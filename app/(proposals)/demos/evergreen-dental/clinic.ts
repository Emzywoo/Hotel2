export const evergreen = {
  path: "/demos/evergreen-dental",
  url: "https://hotel2-three.vercel.app/demos/evergreen-dental",
  phone: "0802 736 0227",
  telephone: "tel:+2348027360227",
  address: "11 Chinedu Ezenyili Street",
  area: "Opposite FMC, Agric Road, Isieke, Asaba",
  map: "https://www.google.com/maps/search/?api=1&query=Evergreen+Dental+Services+11+Chinedu+Ezenyili+Street+Asaba",
  listing: "https://www.finelib.com/listing/Evergreen-Dental-Services/71528/",
  directory: "https://www.medsift.ng/p/evergreen-dental-services-isieke",
} as const;

export const visits = [
  { id: "checkup", name: "Dental check-up", description: "Ask about an examination and discuss what to expect at your visit." },
  { id: "cleaning", name: "Scaling and polishing", description: "Ask about professional cleaning and the time to set aside for your appointment." },
  { id: "fillings", name: "Dental fillings", description: "Arrange a visit to discuss a filling and the options available to you." },
] as const;

export const preferences = ["Morning", "Afternoon"] as const;
export const sampleAmount = 25000;
export const sampleFee = new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0,
}).format(sampleAmount);

export function todayInAsaba() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value;
  return [value("year"), value("month"), value("day")].join("-");
}

export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < todayInAsaba()) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

export function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(value + "T00:00:00Z"));
}
