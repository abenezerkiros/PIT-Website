"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { bookingForOptions, heardOptions, updatesText } from "@/lib/inquiries/hotel";

import { eventRoles, diplomaticRoles, itineraryOptions, parseInquiry, type ServiceType } from "@/lib/inquiries/service";

const inputClass = "mt-2 block min-h-12 w-full rounded-sm border border-white/20 bg-white/[0.04] px-4 py-3 text-base text-white outline-none placeholder:text-white/35 focus:border-[#cfb581] focus:ring-1 focus:ring-[#cfb581] disabled:opacity-60";
const labelClass = "block text-sm leading-6 text-white/80";
const attributionKeys = ["campaignTag", "utmSource", "utmMedium", "utmContent", "utmTerm"] as const;
function Arrow() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>; }
function Optional() { return <span className="ml-1 text-xs text-white/40">(optional)</span>; }
function Field({ label, children, optional = false }: { label: string; children: ReactNode; optional?: boolean }) {
  return <label className={labelClass}>{label}{optional && <Optional />}{children}</label>;
}

const copy = {
  corporate: {
    eyebrow: "For every person. Every movement.", title: ["Your itinerary.", "Our attention."],
    intro: "A roadshow, a conference, or a team on the move. Share what you know, and we’ll work through the arrangements with you.",
    detail: "Dates, destinations, and the size of your group help us begin. If plans are still taking shape, that’s fine too.",
    section: "About your event or roadshow", success: "Your next movement starts here.",
    notes: "Schedule changes, arrival details, or anything that matters to your team.",
  },
  events: {
    eyebrow: "For the moments that bring people together", title: ["Your occasion.", "Every guest considered."],
    intro: "A celebration, a company’s evening, or a gathering months in the making. Tell us about your day and the people who need to be there.",
    detail: "Share the dates and the venue if you have them. We’ll help bring the movements together, from first arrival to last goodnight.",
    section: "About your event", success: "Your occasion is in the conversation.",
    notes: "Guest arrivals, venue timings, accessibility needs, or special requests.",
  },
  diplomatic: {
    eyebrow: "For your mission. To your instructions.", title: ["Your protocol.", "Our preparation."],
    intro: "A principal’s visit or a delegation arriving together. Share the outline, and our Client Experience Team will coordinate the next steps with you.",
    detail: "Start with your organization, dates, and preferred language. Protocol details can be discussed directly with your Client Experience Lead.",
    section: "About your mission’s visit", success: "Your inquiry has been received.",
    notes: "Anything else that would help us begin the conversation.",
  },
} as const;
export type ServiceInquiryProps = { id?: string; campaignTag?: string };
export default function ServiceInquiry({ variant, id: customId, campaignTag = "" }: ServiceInquiryProps & { variant: ServiceType }) {
  const content = copy[variant];
  const id = "contact";
  const diplomatic = variant === "diplomatic";
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const uid = useId();
  const lock = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [tracking, setTracking] = useState({ sourcePage: `/${variant}`, campaignTag: "", utmSource: "", utmMedium: "", utmContent: "", utmTerm: "" });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTracking({
      sourcePage: window.location.pathname.slice(0,500),
      campaignTag: (campaignTag || params.get("utm_campaign") || params.get("campaign") || "").slice(0,200),
      utmSource: (params.get("utm_source") || "").slice(0,200),
      utmMedium: (params.get("utm_medium") || "").slice(0,200),
      utmContent: (params.get("utm_content") || "").slice(0,200),
      utmTerm: (params.get("utm_term") || "").slice(0,200),
    });
  }, [campaignTag, variant]);
  useEffect(() => {
    if (!reference) return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ behavior: "auto", block: "center" });
  }, [reference]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    let payload;
    try { payload = parseInquiry({ ...values, ...tracking, inquiryType: variant, marketingOptIn: values.marketingOptIn === "on" }); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Please check your details."); return; }
    lock.current = true; setSending(true); setError("");
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true || typeof result?.bookingId !== "string") throw new Error(result?.error || "We couldn’t send your request. Your details are still here—please try again.");
      setReference(result.bookingId);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to send your request. Please try again."); }
    finally { lock.current = false; setSending(false); }
  }

  return <section id={id} aria-labelledby={`${uid}-heading`} className="scroll-mt-24 border-y border-[#c5b58e] bg-[#eee7d8] px-6 py-16 text-[#20201d] md:px-[72px] md:py-24">
    <div className="mx-auto grid max-w-[1280px] items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
      <div>
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#806b43]">{content.eyebrow}</p>
        <h2 id={`${uid}-heading`} className="max-w-[450px] text-[clamp(2.75rem,4.6vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.04em]">{content.title[0]}<br />{content.title[1]}</h2>
        <p className="mt-7 max-w-[390px] text-lg leading-8 text-[#625b4e]">{content.intro}</p>
        <div className="my-9 h-px max-w-[390px] bg-[#bba77d]/55" />
        <p className="max-w-[370px] text-base leading-7 text-[#625b4e]">{content.detail}</p>
        <a href="tel:+18884129150" className="mt-8 inline-flex flex-col gap-2 text-[#715b36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#957e5e]"><span className="text-[11px] uppercase tracking-[0.18em]">Prefer a conversation? Call 24/7</span><span className="text-xl">+1-888-412-9150</span></a>
      </div>
      <div className="min-w-0 rounded-sm border border-[#bba77d]/50 border-t-4 border-t-[#bba77d] bg-[#111310] px-6 py-8 text-white shadow-[0_24px_70px_-24px_rgba(43,35,19,0.25)] sm:p-9">
        {reference ? <div ref={successRef} tabIndex={-1} role="status" className="flex min-h-[440px] flex-col justify-center outline-none">
          <span aria-hidden="true" className="mb-8 flex size-14 items-center justify-center rounded-full border border-[#cfb581]/50 text-2xl text-[#cfb581]">✓</span>
          <p className="text-xs uppercase tracking-[0.2em] text-[#cfb581]">Request received</p><h3 className="mt-5 text-4xl font-normal leading-tight">{content.success}</h3><p className="mt-6 text-lg leading-8 text-white/70">Thank you. Our Client Experience Team will follow up using the contact details you shared.</p><p className="mt-6 break-all text-xs text-white/45">Reference: {reference}</p><p className="mt-5 text-sm leading-6 text-white/60">This is an inquiry, not a confirmed reservation. For immediate assistance, call <a href="tel:+18884129150" className="underline underline-offset-4">+1-888-412-9150</a>.</p>
        </div> : <form onSubmit={submit} aria-busy={sending}>
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3"><h3 className="text-3xl font-normal">Let’s begin.</h3><p className="text-xs text-white/50">Only four answers required.</p></div>
          <fieldset disabled={sending} className="min-w-0 space-y-7">
            <legend className="sr-only">Inquiry details</legend>
            <div className="grid gap-5 sm:grid-cols-2"><Field label="Your name"><input name="contactName" autoComplete="name" required maxLength={150} className={inputClass} /></Field><Field label="Email"><input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} /></Field></div>
            <Field label="Phone" optional><input name="phone" type="tel" autoComplete="tel" maxLength={40} className={inputClass} /></Field>
            <fieldset><legend className="mb-3 text-sm leading-6 text-white/80">Are you booking for yourself, for someone else, or for a group?</legend><div className="grid grid-cols-1 gap-2 sm:grid-cols-3">{bookingForOptions.map(option => <label key={option} className="cursor-pointer"><input className="peer sr-only" type="radio" name="bookingFor" value={option} required /><span className="flex min-h-12 items-center justify-center rounded-sm border border-white/20 px-3 py-3 text-sm text-white/70 peer-checked:border-[#cfb581] peer-checked:bg-[#957e5e]/20 peer-checked:text-[#edd7b1] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#cfb581]">{option}</span></label>)}</div></fieldset>
            <div className="border-t border-white/15 pt-7">
              <p className="mb-5 text-[11px] uppercase tracking-[0.2em] text-[#cfb581]">{content.section}</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={diplomatic ? "Embassy, mission or organization" : "Company"} optional>
                  <input name={diplomatic ? "organization" : "company"} autoComplete="organization" maxLength={200} className={inputClass} />
                </Field>
                <Field label="Your role" optional>
                  <select name="role" defaultValue="" className={inputClass}>
                    <option value="" className="bg-[#111310]">Select if applicable</option>
                    {(diplomatic ? diplomaticRoles : eventRoles).map(value => <option className="bg-[#111310]" key={value}>{value}</option>)}
                  </select>
                </Field>
              </div>
            </div>
            {!diplomatic && <Field label="Event or roadshow name" optional><input name="eventName" maxLength={200} className={inputClass}/></Field>}
            <fieldset>
              <legend className="mb-3 text-sm text-white/80">{diplomatic ? "Visit dates" : "Dates"} <Optional /></legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Start date"><input type="date" name="startDate" value={startDate} onChange={event => setStartDate(event.target.value)} max="9999-12-31" className={`${inputClass} min-w-0 [color-scheme:dark]`} /></Field>
                <Field label="End date"><input type="date" name="endDate" value={endDate} onChange={event => setEndDate(event.target.value)} min={startDate || undefined} max="9999-12-31" className={`${inputClass} min-w-0 [color-scheme:dark]`} /></Field>
              </div>
              <p className="mt-2 text-xs leading-6 text-white/45">For one day, just choose a start date. Leave both blank if dates are not confirmed.</p>
            </fieldset>
            {diplomatic ? <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Roughly how many people are in the delegation?" optional><input type="number" inputMode="numeric" name="delegationSize" min="1" max="9999999" step="1" className={inputClass}/></Field>
                <Field label="Preferred language for the conversation" optional><input name="language" maxLength={150} className={inputClass}/></Field>
              </div>
              <Field label="Protocol notes or special instructions" optional><textarea name="protocolNotes" maxLength={3000} rows={3} className={`${inputClass} resize-y`} placeholder="Arrival order, reception preferences, or arrangements to discuss." /></Field>
            </> : <>
              <Field label="Where it’s happening (city or venue)" optional><input name="location" maxLength={500} className={inputClass}/></Field>
              <Field label="Roughly how many people are traveling?" optional><input type="number" inputMode="numeric" name="travelers" min="1" max="9999999" step="1" className={inputClass}/></Field>
              <fieldset><legend className="mb-3 text-sm text-white/80">Do you have an itinerary to share? <Optional /></legend>
                <div className="flex flex-wrap gap-3">{itineraryOptions.map(value => <label key={value} className="cursor-pointer"><input type="radio" name="itinerary" value={value} className="peer sr-only"/><span className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/20 px-6 py-3 text-sm text-white/70 peer-checked:border-[#cfb581] peer-checked:bg-[#957e5e]/20 peer-checked:text-[#edd7b1] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#cfb581]">{value}</span></label>)}</div>
                <label className="mt-3 flex cursor-pointer items-center gap-3 text-xs text-white/50"><input type="radio" name="itinerary" value="" defaultChecked className="accent-[#cfb581]"/>Leave blank</label>
                <p className="mt-2 text-xs leading-6 text-white/45">If you have one, our team will arrange to receive it when they follow up.</p>
              </fieldset>
            </>}
            <Field label="How did you hear about us?"><select name="heardAbout" required defaultValue="" className={inputClass}><option value="" disabled className="bg-[#111310]">Please select</option>{heardOptions.map(value => <option className="bg-[#111310]" key={value}>{value}</option>)}</select></Field>
            <Field label="Anything else we should know?" optional><textarea name="notes" maxLength={3000} rows={4} className={`${inputClass} resize-y`} placeholder={content.notes} /></Field>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-white/65"><input name="marketingOptIn" type="checkbox" className="mt-1 size-4 shrink-0 accent-[#cfb581]"/>{updatesText}</label>
            <input type="hidden" name="sourcePage" value={tracking.sourcePage}/>{attributionKeys.map(key => <input key={key} type="hidden" name={key} value={tracking[key]}/>)}
            <button type="submit" disabled={sending} className="flex min-h-14 w-full items-center justify-between gap-5 rounded-sm bg-[#957e5e] px-6 py-4 text-sm font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#ad9061] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cfb581] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none"><span>{sending ? "Sending your request…" : "Start the conversation"}</span><Arrow /></button>
          </fieldset>
          {error && <p role="alert" className="mt-5 rounded-sm border border-red-300/25 bg-red-300/5 p-4 text-sm leading-6 text-red-200">{error}</p>}
        </form>}
      </div>
    </div>
  </section>;
}
