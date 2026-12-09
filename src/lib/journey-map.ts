import { locations } from './journey-quote';

type Point = { lat: number; lon: number };
export type MapResult = { image: Blob; routeShown: boolean; withinDC: boolean };
// An illustrative central-DC point, deliberately not the customer's address.
const centralDC: Point = { lat: 38.9072, lon: -77.0369 };
// Fixed representative terminal-area points for the approved airports.
// These are approximate map endpoints, not assigned pickup curbs or terminals.
// Avoid free-text airport geocoding: it can return unrelated places with HTTP 200.
const points = new Map<string, Point>([
  ['dc', centralDC],
  ['dca', { lat: 38.8534, lon: -77.0435 }],
  ['iad', { lat: 38.9531, lon: -77.4480 }],
  ['bwi', { lat: 39.1801, lon: -76.6689 }],
]);
const queries: Record<string, string> = {
  union: 'Union Station, Washington, DC, USA',
  'bwi-train': 'BWI Airport Rail Station, Maryland, USA',
  'baltimore-penn': 'Baltimore Penn Station, Baltimore, Maryland, USA',
  'old-town': 'Old Town, Alexandria, Virginia, USA',
  // Representative non-Old-Town area, never treated as an exact pickup point.
  alexandria: 'West End, Alexandria, Virginia, USA',
};
async function endpoint(id: string, apiKey: string, signal: AbortSignal): Promise<Point> {
  const location = locations.find(item => item.id === id);
  if (!location) throw new Error('Unknown area');
  const cached = points.get(id);
  if (cached) return cached;
  const query = new URLSearchParams({ text: queries[id] ?? `${location.label}, USA`, filter: 'countrycode:us', limit: '1', format: 'json', apiKey });
  const response = await fetch(`https://api.geoapify.com/v1/geocode/search?${query}`, { signal });
  if (!response.ok) throw new Error('Location lookup unavailable');
  const data = await response.json();
  const { lat, lon } = data.results?.[0] ?? {};
  // Fail closed if a similarly named place outside the DC/MD/VA region is returned.
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < 37 || lat > 40.5 || lon < -79.5 || lon > -75) throw new Error('Area could not be located');
  const point = { lat, lon };
  points.set(id, point);
  return point;
}
// Geoapify supports encoded polyline5 overlays. Encoding preserves the full
// driving route at ~1m precision while substantially reducing the request body.
export function encodeRoute(points: Point[]): string {
  let previousLat = 0;
  let previousLon = 0;
  const chunks: string[] = [];
  function append(delta: number) {
    let value = delta < 0 ? ~(delta << 1) : delta << 1;
    while (value >= 0x20) {
      chunks.push(String.fromCharCode((0x20 | (value & 0x1f)) + 63));
      value >>>= 5;
    }
    chunks.push(String.fromCharCode(value + 63));
  }
  for (const point of points) {
    const lat = Math.round(point.lat * 1e5);
    const lon = Math.round(point.lon * 1e5);
    append(lat - previousLat);
    append(lon - previousLon);
    previousLat = lat;
    previousLon = lon;
  }
  return chunks.join('');
}

export async function loadJourneyMap(pickup: string, dropoff: string, apiKey: string, signal: AbortSignal): Promise<MapResult> {
  const [from, to] = await Promise.all([endpoint(pickup, apiKey, signal), endpoint(dropoff, apiKey, signal)]);
  const withinDC = pickup === 'dc' && dropoff === 'dc';
  let lines: Point[][] = [];
  if (!withinDC) {
    try {
      const params = new URLSearchParams({ waypoints: `${from.lat},${from.lon}|${to.lat},${to.lon}`, mode: 'drive', apiKey });
      const response = await fetch(`https://api.geoapify.com/v1/routing?${params}`, { signal });
      if (!response.ok) throw new Error('Route unavailable');
      const data = await response.json();
      const geometry = data.features?.[0]?.geometry;
      const coordinates = geometry?.type === 'MultiLineString' ? geometry.coordinates : geometry?.type === 'LineString' ? [geometry.coordinates] : [];
      if (!Array.isArray(coordinates) || !coordinates.length) throw new Error('No route');
      lines = coordinates.map((line: unknown) => {
        if (!Array.isArray(line) || line.length < 2) throw new Error('Invalid route');
        return line.map((pair: unknown) => {
          if (!Array.isArray(pair) || !Number.isFinite(pair[0]) || !Number.isFinite(pair[1]) || Math.abs(pair[0]) > 180 || Math.abs(pair[1]) > 85) throw new Error('Invalid route point');
          return { lon: pair[0] as number, lat: pair[1] as number };
        });
      });
    } catch (error) {
      if (signal.aborted) throw error;
      // Show real endpoint markers only; never substitute a fake driving route.
      lines = [];
    }
  }
  const markers = withinDC
    ? [{ ...centralDC, color: '#B79150', size: 'medium', text: 'DC' }]
    : [{ ...from, color: '#B79150', size: 'medium', text: 'A' }, { ...to, color: '#9E1A17', size: 'medium', text: 'B' }];
  const mapUrl = `https://maps.geoapify.com/v1/staticmap?apiKey=${encodeURIComponent(apiKey)}`;
  const geometries = lines.map(value => ({
    type: 'polyline5', value: encodeRoute(value), linecolor: '#B79150', linewidth: 5,
  }));
  async function render(withRoute: boolean) {
    const body = {
      style: 'dark-matter', width: 900, height: 450,
      ...(withinDC ? { center: centralDC, zoom: 11 } : {}),
      markers,
      // Omit this property altogether for the marker-only fallback.
      ...(withRoute ? { geometries } : {}),
    };
    return fetch(mapUrl, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body), signal,
    });
  }
  let routeShown = geometries.length > 0;
  let response = await render(routeShown);
  // A route overlay must never prevent the real base map from being shown.
  // Do not retry authentication or quota failures; only rejected render payloads.
  if (routeShown && (response.status === 400 || response.status === 413 || response.status === 422)) {
    routeShown = false;
    response = await render(false);
  }
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
    throw new Error(`Map rendering failed (HTTP ${response.status}).`);
  }
  return { image: await response.blob(), routeShown, withinDC };
}
