"use client";

import { useEffect, useState } from 'react';
import { loadJourneyMap, type MapResult } from '@/lib/journey-map';
import { locations } from '@/lib/journey-quote';

// Bounded, session-only image cache. Price/date/vehicle edits never refetch the map.
const cache = new Map<string, MapResult>();
type State = { route: string; url?: string; result?: MapResult; error?: boolean };
export default function JourneyRouteMap({ pickup, dropoff }: { pickup: string; dropoff: string }) {
  const [state, setState] = useState<State>({ route: '' });
  const [retry, setRetry] = useState(0);
  const key = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY ?? '';
  const route = `${pickup}|${dropoff}`;
  const from = locations.find(item => item.id === pickup)?.label ?? pickup;
  const to = locations.find(item => item.id === dropoff)?.label ?? dropoff;
  useEffect(() => {
    if (!key || !pickup || !dropoff) return;
    const controller = new AbortController();
    let url = '';
    setState({ route });
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    async function run() {
      try {
        const result = cache.get(route) ?? await loadJourneyMap(pickup, dropoff, key, controller.signal);
        if (controller.signal.aborted) return;
        if (result.routeShown || result.withinDC) {
          if (cache.size >= 20) cache.delete(cache.keys().next().value!);
          cache.set(route, result);
        }
        url = URL.createObjectURL(result.image);
        setState({ route, url, result });
      } catch {
        if (!disposed) setState({ route, error: true });
      } finally { window.clearTimeout(timeout); }
    }
    let disposed = false;
    // Avoid requesting maps while someone quickly changes their selection.
    const delay = window.setTimeout(() => { void run(); }, 250);
    return () => { disposed = true; window.clearTimeout(delay); window.clearTimeout(timeout); controller.abort(); if (url) URL.revokeObjectURL(url); };
  }, [pickup, dropoff, key, route, retry]);
  const current = state.route === route ? state : undefined;
  const failed = !key || current?.error;
  const explanation = current?.result?.withinDC
    ? 'Washington, DC overview. Your route will depend on the exact addresses.'
    : current?.result && !current.result.routeShown
      ? 'Approximate locations only. The driving route is temporarily unavailable.'
      : 'Approximate driving route using central DC and representative area points. Actual pickup locations and routes may differ.';
  return <figure className="overflow-hidden border border-[#B79150]/25 bg-[#211B15]">
    <div className="relative aspect-[2/1] min-h-40" aria-busy={!failed && !current?.url}>
      {current?.url ? (
        // Dynamic provider image fetched as a blob; no Next image host config needed.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={current.url} alt={current.result?.withinDC ? 'Map of Washington, DC' : `${current.result?.routeShown ? 'Approximate driving route' : 'Approximate locations'}: ${from} to ${to}`} width={900} height={450} className="block h-full w-full object-contain" onError={() => setState({ route, error: true })} />
      ) : <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-sm text-[#EAE3CB]/80">
        <p>{failed ? 'Map preview is unavailable for this location due to lack availablity on map. You can still get a quote and book.' : 'Loading your approximate route…'}</p>
        {failed && key && <button type="button" onClick={() => { cache.delete(route); setRetry(value => value + 1); }} className="underline decoration-[#B79150] underline-offset-4">Retry map</button>}
      </div>}
    </div>
    <figcaption className="space-y-2 border-t border-[#B79150]/20 px-4 py-3 text-[11px] leading-5 text-[#EAE3CB]/70">
      <p>{explanation}</p>
      <p className="flex flex-wrap gap-x-3"><span>A · Pickup &nbsp; B · Destination</span><a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer" className="underline">Powered by Geoapify</a><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">© OpenStreetMap contributors</a><a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer" className="underline">© OpenMapTiles</a></p>
    </figcaption>
  </figure>;
}
