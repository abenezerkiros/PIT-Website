export const bookingForOptions = ["Myself", "Someone else", "A group"] as const;
export const heardOptions = ["Google or another search", "LinkedIn", "A referral", "An event", "We've worked with you before", "Other"] as const;
export const roleOptions = ["Concierge", "Front office", "Group sales", "Management", "Other"] as const;
export const needOptions = ["A car for a guest", "A group arrival", "A partnership with our hotel"] as const;
export const updatesText = "Send me occasional updates from Premier";
const limits = { contactName: 150, email: 254, phone: 40, bookingFor: 40, heardAbout: 100, notes: 3000, hotelName: 200, role: 80, need: 100, dates: 200, sourcePage: 500, campaignTag: 200, utmSource: 200, utmMedium: 200, utmContent: 200, utmTerm: 200 } as const;
export type HotelInquiry = Record<keyof typeof limits, string> & { inquiryType: "hotel"; marketingOptIn: boolean };
export function parseHotelInquiry(input: unknown): HotelInquiry {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Invalid inquiry.");
  const data = input as Record<string, unknown>;
  if (data.inquiryType !== "hotel") throw new Error("Invalid inquiry type.");
  const result = { inquiryType: "hotel" } as HotelInquiry;
  const required = new Set(["contactName", "email", "bookingFor", "heardAbout"]);
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    const value = data[key] ?? "";
    if (typeof value !== "string") throw new Error(`Invalid ${key}.`);
    const cleaned = value.trim();
    if (required.has(key) && !cleaned) throw new Error("Please complete your name, email, booking-for choice and how you heard about us.");
    if (cleaned.length > limits[key]) throw new Error(`Please shorten ${key}.`);
    result[key] = cleaned;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email)) throw new Error("Please enter a valid email address.");
  for (const [key, choices, optional] of [
    ["bookingFor", bookingForOptions, false], ["heardAbout", heardOptions, false],
    ["role", roleOptions, true], ["need", needOptions, true],
  ] as const) {
    if (!(optional && !result[key]) && !(choices as readonly string[]).includes(result[key])) throw new Error(`Please select a valid ${key}.`);
  }
  if (data.marketingOptIn !== undefined && typeof data.marketingOptIn !== "boolean") throw new Error("Invalid updates preference.");
  result.marketingOptIn = data.marketingOptIn === true;
  if (result.sourcePage && (!result.sourcePage.startsWith("/") || result.sourcePage.startsWith("//") || /[?#\r\n]/.test(result.sourcePage))) throw new Error("Invalid source page.");
  return result;
}
export function inquiryRows(data: HotelInquiry): [string, string][] {
  return [
    ["Name", data.contactName], ["Email", data.email], ["Phone", data.phone],
    ["Booking for", data.bookingFor], ["How they heard about us", data.heardAbout],
    ["Hotel", data.hotelName], ["Role", data.role], ["What they need", data.need],
    ["Dates", data.dates], ["Anything else", data.notes],
    ["Occasional updates", data.marketingOptIn ? "Opted in" : "Not opted in"],
    ["Source page", data.sourcePage], ["Campaign", data.campaignTag],
    ["UTM source", data.utmSource], ["UTM medium", data.utmMedium],
    ["UTM content", data.utmContent], ["UTM term", data.utmTerm],
  ];
}
export function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}
