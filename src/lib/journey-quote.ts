// One-way transfers TO/FROM Washington, DC. Source: PIT RATES 2026.
// All amounts are cents; hourly service and optional extras are outside this calculator.
export const locations = [
  { id: "dc", label: "Washington, DC (within the city)" },
  { id: "arlington", label: "Arlington, VA" },
  { id: "union", label: "Union Station, DC" },
  { id: "dca", label: "Reagan National Airport (DCA)" },
  { id: "old-town", label: "Alexandria, VA \u2014 Old Town" },
  { id: "falls-church", label: "Falls Church, VA" },
  { id: "mclean", label: "McLean, VA" },
  { id: "oxon-hill", label: "Oxon Hill, MD" },
  { id: "iad", label: "Dulles International Airport (IAD)" },
  { id: "alexandria", label: "Alexandria, VA \u2014 outside Old Town" },
  { id: "herndon", label: "Herndon, VA" },
  { id: "reston", label: "Reston, VA" },
  { id: "springfield", label: "Springfield, VA" },
  { id: "bethesda", label: "Bethesda, MD" },
  { id: "silver-spring", label: "Silver Spring, MD" },
  { id: "potomac", label: "Potomac, MD" },
  { id: "rockville", label: "Rockville, MD" },
  { id: "sterling", label: "Sterling, VA" },
  { id: "fairfax", label: "Fairfax, VA" },
  { id: "woodbridge", label: "Woodbridge, VA" },
  { id: "bowie", label: "Bowie, MD" },
  { id: "upper-marlboro", label: "Upper Marlboro, MD" },
  { id: "waldorf", label: "Waldorf, MD" },
  { id: "college-park", label: "College Park, MD" },
  { id: "annandale", label: "Annandale, VA" },
  { id: "vienna", label: "Vienna, VA" },
  { id: "bwi", label: "BWI Marshall Airport" },
  { id: "bwi-train", label: "BWI Train Station" },
  { id: "annapolis", label: "Annapolis, MD" },
  { id: "ellicott-city", label: "Ellicott City, MD" },
  { id: "quantico", label: "Quantico, VA" },
  { id: "leesburg", label: "Leesburg, VA" },
  { id: "manassas", label: "Manassas, VA" },
  { id: "baltimore", label: "Baltimore, MD" },
  { id: "baltimore-penn", label: "Baltimore Penn Station" },
 ] as const;
export const vehicles = [
  { id: 's-class', label: 'Mercedes-Benz S-Class', capacity: 'Benz S580 rate', column: 4, airportFee: 500 },
  { id: 'e-class', label: 'Sedan', capacity: 'Benz E350 · BMW 740 · Cadillac XTS', column: 0, airportFee: 500 },
  { id: 'escalade', label: 'Cadillac Escalade', capacity: 'Dedicated Escalade rate', column: 2, airportFee: 500 },
  { id: 'suburban', label: 'SUV · Chevrolet Suburban', capacity: 'General SUV rate', column: 1, airportFee: 500 },
  { id: 'sprinter', label: 'Mercedes-Benz Sprinter', capacity: 'Sprinter transfer', column: 3, airportFee: 0 },
  { id: 'bus-small', label: '24 / 28 passenger bus', capacity: 'Group transfer', column: 5, airportFee: 0 },
  { id: 'bus-medium', label: '32 / 40 passenger bus', capacity: 'Group transfer', column: 6, airportFee: 0 },
  { id: 'bus-large', label: '55 passenger coach', capacity: 'Group transfer', column: 7, airportFee: 0 },
] as const;
// Base rates in the order: sedan, SUV, Escalade, Sprinter, S580, small/medium/large bus.
const baseRates: Record<string, readonly number[]> = {
  "dc": [8500, 13000, 15000, 27500, 17000, 70000, 80000, 82500],
  "arlington": [8500, 13000, 15000, 27500, 17000, 70000, 80000, 82500],
  "union": [8500, 13000, 15000, 27500, 17000, 70000, 80000, 82500],
  "dca": [8500, 13000, 15000, 27500, 17000, 70000, 80000, 82500],
  "old-town": [11000, 13000, 15000, 31500, 19000, 70000, 80000, 82500],
  "falls-church": [11000, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "mclean": [11000, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "oxon-hill": [11000, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "iad": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "alexandria": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "herndon": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "reston": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "springfield": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "bethesda": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "silver-spring": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "potomac": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "rockville": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "sterling": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "fairfax": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "woodbridge": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "bowie": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "upper-marlboro": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "waldorf": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "college-park": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "annandale": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "vienna": [12500, 17000, 19000, 31500, 19000, 70000, 80000, 82500],
  "bwi": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "bwi-train": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "annapolis": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "ellicott-city": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "quantico": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "leesburg": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "manassas": [18000, 21000, 21000, 31500, 23000, 70000, 80000, 82500],
  "baltimore": [21000, 23000, 23000, 31500, 23000, 70000, 80000, 82500],
  "baltimore-penn": [21000, 23000, 23000, 31500, 23000, 70000, 80000, 82500],
};
export const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
export type Direction = 'from-dc' | 'to-dc';
export function routeFor(direction: Direction, location: string) {
  return direction === 'from-dc' ? { pickup: 'dc', dropoff: location } : { pickup: location, dropoff: 'dc' };
}
export function calculateQuote(pickup: string, dropoff: string, vehicleId: string, time: string) {
  const from = locations.find(l => l.id === pickup);
  const to = locations.find(l => l.id === dropoff);
  const vehicle = vehicles.find(v => v.id === vehicleId);
  if (!from || !to || !vehicle || (pickup !== 'dc' && dropoff !== 'dc')) return null;
  // DC -> DC is a valid within-city transfer, with exact addresses collected later.
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const area = pickup === 'dc' ? dropoff : pickup;
  const base = baseRates[area][vehicle.column];
  const gratuity = Math.round(base * .2);
  const admin = Math.round(base * .15);
  const fuel = Math.round(base * .1);
  // PDF explicitly charges $5 at DCA/IAD only, not BWI; Sprinter/buses have no airport fee.
  const airport = ['dca','iad'].includes(area) ? vehicle.airportFee : 0;
  const overnight = time && (Number(time.slice(0, 2)) >= 23 || Number(time.slice(0, 2)) < 6) ? 2500 : 0;
  return { base, gratuity, admin, fuel, airport, overnight, total: base + gratuity + admin + fuel + airport + overnight };
}
export type JourneyPrefill = { pickup: string; dropoff: string; date: string; time: string; vehicle: string; estimate: number | null };
// Same-page, in-memory handoff: no personal data stored in the URL or browser storage.
let pending: JourneyPrefill | null = null;
const listeners = new Set<(value: JourneyPrefill) => void>();
export function sendJourney(value: JourneyPrefill) {
  if (listeners.size) listeners.forEach(listener => listener(value));
  else pending = value;
}
export function receiveJourney(listener: (value: JourneyPrefill) => void) {
  listeners.add(listener);
  if (pending) { const value = pending; pending = null; listener(value); }
  return () => { listeners.delete(listener); };
}
