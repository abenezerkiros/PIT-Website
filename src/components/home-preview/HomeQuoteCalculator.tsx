"use client";

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import JourneyRouteMap from './JourneyRouteMap';
import { calculateQuote, locations, money, routeFor, sendJourney, vehicles, type Direction } from '@/lib/journey-quote';

const heading = { fontFamily: 'var(--font-heading), Georgia, serif' };
const field = 'mt-3 min-h-12 w-full min-w-0 rounded-none border border-[#BEB8A9] bg-[#F6F1E7] px-3 py-3 text-base text-[#15110D] outline-none focus:border-[#9E1A17] focus:ring-1 focus:ring-[#9E1A17] [color-scheme:light]';
const label = 'block min-w-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#584A39]';
function todayDC() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
function LocationField({ title, value, onChange }: { title: string; value: string; onChange: (value: string) => void }) {
  return <label className={label}>{title}<select required className={field} value={value} onChange={e => onChange(e.target.value)}><option value="">Choose a location</option>{locations.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}</select></label>;
}
function DirectionField({ value, onChange }: { value: Direction; onChange: (value: Direction) => void }) {
  return <label className={label}>Direction<select className={field} value={value} onChange={e => onChange(e.target.value as Direction)}><option value="from-dc">From Washington, DC</option><option value="to-dc">To Washington, DC</option></select></label>;
}
export default function HomeQuoteCalculator() {
  const uid = useId();
  const [direction, setDirection] = useState<Direction>('from-dc');
  const [location, setLocation] = useState('');
  const { pickup, dropoff } = routeFor(direction, location);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [vehicle, setVehicle] = useState<string>('s-class');
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!open || !dialog.current) return;
    const node = dialog.current;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = 'hidden';
    return () => { node.close(); document.body.style.overflow = overflow; trigger.current?.focus({ preventScroll: true }); };
  }, [open]);
  const quote = calculateQuote(pickup, dropoff, vehicle, time);
  const selected = vehicles.find(v => v.id === vehicle)!;
  const from = locations.find(l => l.id === pickup);
  const to = locations.find(l => l.id === dropoff);
  function book() {
    const target = document.getElementById('book');
    if (!target) { setError('The booking form is not available on this page. Please call +1-888-412-9150.'); return; }
    if (!from || !to || !quote) return;
    sendJourney({ pickup: from.label, dropoff: to.label, date, time, vehicle: selected.label, estimate: quote?.total ?? null });
    setOpen(false);
    // Use the site's existing hash navigation / smooth-scroll behavior.
    requestAnimationFrame(() => { window.location.hash = 'book'; target.scrollIntoView({ block: 'start', behavior: 'instant' }); });
  }
  return <>
    <div className="relative z-10 mx-auto w-[calc(100%-48px)] max-w-[1840px] bg-[#F6F1E7] shadow-[0_22px_50px_rgba(58,43,20,0.10)] md:w-[calc(100%-96px)] lg:w-[90%]">
      <form onSubmit={e => { e.preventDefault(); setError(''); setOpen(true); }} className="grid xl:grid-cols-[1fr_4fr]">
        <div className="border-b border-[#B79150]/35 px-6 py-7 xl:border-b-0 xl:border-r xl:px-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#A18143]">Your fare, before you book</p>
          <p className="mt-3 text-3xl md:text-4xl" style={heading}>Let’s begin.</p>
        </div>
        <div className="grid items-end gap-5 px-6 py-7 md:grid-cols-2 xl:grid-cols-[1.1fr_1.1fr_.85fr_1fr]">
          <DirectionField value={direction} onChange={setDirection} />
          <LocationField title={direction === "from-dc" ? "Destination area" : "Pick-up area"} value={location} onChange={setLocation} />
          <label className={label}>Date<input required aria-label="Journey date" type="date" min={todayDC()} value={date} onChange={e => setDate(e.target.value)} className={field} /></label>
          <button ref={trigger} className="flex min-h-14 items-center justify-between gap-4 bg-[#9E1A17] px-6 py-4 text-sm font-semibold text-[#F6F1E7] hover:bg-[#811512] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17]">See your quote <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </div>
    {ready && open && createPortal(<dialog ref={dialog} aria-labelledby={`${uid}-title`} onCancel={() => setOpen(false)} onClick={e => { if (e.target === e.currentTarget) setOpen(false); }} className="fixed inset-0 m-auto max-h-[94dvh] w-[96vw] max-w-[1580px] overflow-auto border border-[#B79150]/30 bg-[#15110D] p-0 text-[#EAE3CB] shadow-2xl backdrop:bg-black/75" data-lenis-prevent>
      <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close quote" className="sticky left-full top-3 z-20 mr-3 flex size-10 items-center justify-center rounded-full border border-[#B79150]/50 bg-[#15110D] text-2xl text-[#EAE3CB]">×</button>
      <form onSubmit={e => { e.preventDefault(); book(); }} className="-mt-10 grid lg:grid-cols-[.9fr_1.25fr]">
        <div className="bg-[#EDE2CD] px-6 py-12 text-[#15110D] md:px-10 lg:py-14">
          <p className="text-[10px] uppercase tracking-[.25em] text-[#A18143]"><span className="mr-3 text-[#9E1A17]">●</span>Your quote</p>
          <h2 id={`${uid}-title`} className="mt-5 text-[clamp(2.25rem,3.2vw,3.5rem)] leading-[1.06]" style={heading}>Your quote, <em className="font-normal text-[#B79150]">before you book.</em></h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <DirectionField value={direction} onChange={setDirection} />
            <LocationField title={direction === "from-dc" ? "Destination area" : "Pick-up area"} value={location} onChange={setLocation} />
            <label className={label}>Date<input required type="date" min={todayDC()} value={date} onChange={e => setDate(e.target.value)} className={field} /></label>
            <label className={label}>Time · Washington, DC<input required type="time" value={time} onChange={e => setTime(e.target.value)} className={field} /></label>
          </div>
          <p className="mt-4 text-xs leading-6 text-[#584332]">One-way transfer {direction === "from-dc" ? "from" : "to"} Washington, DC. Enter your exact addresses in the booking form.</p>
          <fieldset className="mt-7"><legend className={label}>Choose your vehicle</legend><div className="mt-3 space-y-2">{vehicles.map(v => {
            const price = calculateQuote(pickup, dropoff, v.id, time);
            return <label key={v.id} className={`flex cursor-pointer items-center gap-3 border p-4 ${vehicle === v.id ? 'border-[#9E1A17] bg-[#F6F1E7]' : 'border-[#BEB8A9]'}`}><input type="radio" name={`${uid}-vehicle`} value={v.id} checked={vehicle === v.id} onChange={() => setVehicle(v.id)} className="accent-[#9E1A17]" /><span className="min-w-0 flex-1"><span className="block text-xl leading-tight" style={heading}>{v.label}</span><span className="mt-1 block text-xs text-[#584332]">{v.capacity}</span></span><span className="shrink-0 text-lg" style={heading}>{price ? money(price.total) : 'On request'}</span></label>;
          })}</div></fieldset>
        </div>
        <div className="flex flex-col px-6 py-12 md:px-10 lg:py-14">
          <JourneyRouteMap pickup={pickup} dropoff={dropoff} />
          <div className="mt-5 flex items-center justify-between gap-5 text-sm"><span>{from?.label}</span><span aria-hidden="true" className="text-[#B79150]">→</span><span className="text-right">{to?.label}</span></div>
          <div aria-live="polite" aria-atomic="true" className="mt-9">
            <p className="text-[10px] uppercase tracking-[.2em] text-[#B79150]">{quote ? 'Your estimated fare · 2026 rates' : 'A quote tailored to your route'}</p>
            <p className="mt-3 text-5xl md:text-6xl" style={heading}>{quote ? money(quote.total) : 'Let’s plan it.'}</p>
            {quote ? <dl className="mt-5 text-sm">{[
              [`${selected.label} · base`, quote.base], ['Gratuity · 20%', quote.gratuity], ['Administration · 15%', quote.admin], ['Fuel · 10%', quote.fuel], ['Airport fee', quote.airport], ['Overnight fee · 11 pm–5:59 am', quote.overnight],
            ].map(([name, amount]) => <div key={String(name)} className="flex justify-between gap-4 border-t border-[#EAE3CB]/15 py-3"><dt>{name}</dt><dd>{money(Number(amount))}</dd></div>)}</dl> : <p className="mt-5 leading-7 text-[#EAE3CB]/80">Choose an area to calculate your one-way transfer estimate.</p>}
          </div>
          <p className="mt-4 text-xs leading-6 text-[#EAE3CB]/70">{!time && 'Select a pickup time to include any overnight fee. '}One-way fare based on the 2026 rate sheet. Includes the listed charges. Tolls, parking, greeters, extra stops, child seats and additional waiting may cost extra. Special-event rates may vary. Our team confirms availability and the final price.</p>
          <div className="mt-7 flex flex-wrap items-center gap-5"><button type="submit" className="flex min-h-14 flex-1 items-center justify-between gap-8 bg-[#EDE2CD] px-6 py-4 text-sm font-semibold text-[#9E1A17] hover:bg-[#F6F1E7]">{quote ? 'Book this ride' : 'Request this ride'}<span aria-hidden="true">↗</span></button><a
  href="#book"
  onClick={(event) => {
    event.preventDefault();

    const target = document.getElementById("book");
    if (!target) return;

    setOpen(false);

    requestAnimationFrame(() => {
      window.location.hash = "book";
      target.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    });
  }}
  className="text-sm underline decoration-[#B79150] underline-offset-8"
>
  Speak with our team
</a></div>
          <p className="mt-5 text-xs text-[#EAE3CB]/70">Moving a group or an event? <a className="underline underline-offset-4" href="/event-group-transportation-washington-dc#event-inquiry">Request a proposal</a></p>
          {error && <p role="alert" className="mt-4 text-sm text-[#EDE2CD]">{error}</p>}
        </div>
      </form>
    </dialog>, document.body)}
  </>;
}
