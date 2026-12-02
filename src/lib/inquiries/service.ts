import { bookingForOptions, heardOptions, inquiryRows as hotelRows, parseHotelInquiry, type HotelInquiry } from "./hotel";
export { escapeHtml, updatesText } from "./hotel";
export const eventRoles = ["Executive assistant", "Travel manager", "Event planner", "Other"] as const;
export const diplomaticRoles = ["Protocol", "Administration", "Security", "Other"] as const;
export const itineraryOptions = ["Yes", "Not yet"] as const;
export type ServiceType = "corporate" | "events" | "diplomatic";
export const labels = { hotel: "Hotel", corporate: "Corporate", events: "Events", diplomatic: "Diplomatic" } as const;
const commonLimits = { contactName: 150, email: 254, phone: 40, bookingFor: 40, heardAbout: 100, notes: 3000, role: 80, startDate: 10, endDate: 10, sourcePage: 500, campaignTag: 200, utmSource: 200, utmMedium: 200, utmContent: 200, utmTerm: 200 };
const eventLimits = { company: 200, eventName: 200, location: 500, travelers: 7, itinerary: 20 };
const diplomaticLimits = { organization: 200, delegationSize: 7, language: 150, protocolNotes: 3000 };
type Common = Record<keyof typeof commonLimits,string> & { marketingOptIn: boolean };
export type EventInquiry = Common & Record<keyof typeof eventLimits,string> & { inquiryType: "corporate" | "events" };
export type DiplomaticInquiry = Common & Record<keyof typeof diplomaticLimits,string> & { inquiryType: "diplomatic" };
export type Inquiry = HotelInquiry | EventInquiry | DiplomaticInquiry;

export function validateDates(start: string, end: string) {
  for (const value of [start,end]) {
    if (!value) continue;
    const date = new Date(`${value}T00:00:00.000Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime()) || date.toISOString().slice(0,10) !== value) throw new Error("Please select a valid calendar date.");
  }
  if (end && !start) throw new Error("Please choose a start date before adding an end date.");
  if (start && end && end < start) throw new Error("The end date cannot be before the start date.");
}
export function parseInquiry(input: unknown): Inquiry {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Invalid inquiry.");
  const raw = input as Record<string,unknown>;
  if (raw.inquiryType === "hotel") return parseHotelInquiry(raw);
  if (!["corporate","events","diplomatic"].includes(String(raw.inquiryType))) throw new Error("Invalid inquiry type.");
  const diplomatic = raw.inquiryType === "diplomatic";
  const limits = { ...commonLimits, ...(diplomatic ? diplomaticLimits : eventLimits) };
  const data: Record<string,string> = {};
  for (const [key,max] of Object.entries(limits)) {
    const value = raw[key] ?? "";
    if (typeof value !== "string") throw new Error(`Invalid ${key}.`);
    data[key] = value.trim();
    if (data[key].length > max) throw new Error(`Please shorten ${key}.`);
  }
  if (!["contactName","email","bookingFor","heardAbout"].every(key=>data[key])) throw new Error("Please complete your name, email, booking-for choice and how you heard about us.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error("Please enter a valid email address.");
  const select = (key: string, choices: readonly string[], optional = false) => {
    if (!(optional && !data[key]) && !choices.includes(data[key])) throw new Error(`Please select a valid ${key}.`);
  };
  select("bookingFor",bookingForOptions); select("heardAbout",heardOptions);
  select("role",diplomatic ? diplomaticRoles : eventRoles,true);
  if (!diplomatic) select("itinerary",itineraryOptions,true);
  const count = diplomatic ? data.delegationSize : data.travelers;
  if (count && !/^[1-9]\d{0,6}$/.test(count)) throw new Error("Please enter a whole number of travelers greater than zero.");
  validateDates(data.startDate,data.endDate);
  if (raw.marketingOptIn !== undefined && typeof raw.marketingOptIn !== "boolean") throw new Error("Invalid updates preference.");
  if (data.sourcePage && (!data.sourcePage.startsWith("/") || data.sourcePage.startsWith("//") || /[?#\r\n]/.test(data.sourcePage))) throw new Error("Invalid source page.");
  return { ...data, inquiryType: raw.inquiryType, marketingOptIn: raw.marketingOptIn === true } as EventInquiry | DiplomaticInquiry;
}
export function inquiryRows(data: Inquiry): [string,string][] {
  if (data.inquiryType === "hotel") return hotelRows(data);
  const specific: [string,string][] = data.inquiryType === "diplomatic" ? [
    ["Embassy, mission or organization",data.organization], ["Role",data.role],
    ["Visit start date",data.startDate], ["Visit end date",data.endDate],
    ["Delegation size",data.delegationSize], ["Preferred language",data.language],
    ["Protocol notes or special instructions",data.protocolNotes],
  ] : [
    ["Company",data.company], ["Role",data.role], ["Event or roadshow",data.eventName],
    ["Start date",data.startDate], ["End date",data.endDate], ["City or venue",data.location],
    ["Number of travelers",data.travelers], ["Itinerary available",data.itinerary],
  ];
  return [["Name",data.contactName],["Email",data.email],["Phone",data.phone],
    ["Booking for",data.bookingFor],["How they heard about us",data.heardAbout],...specific,
    ["Anything else",data.notes],["Occasional updates",data.marketingOptIn ? "Opted in" : "Not opted in"],
    ["Source page",data.sourcePage],["Campaign",data.campaignTag],["UTM source",data.utmSource],
    ["UTM medium",data.utmMedium],["UTM content",data.utmContent],["UTM term",data.utmTerm]];
}
export function inquiryOrganization(data: Inquiry): string {
  if (data.inquiryType === "hotel") return data.hotelName;
  return data.inquiryType === "diplomatic" ? data.organization : data.company;
}
