export const INVITATION = {
  couple: {
    bride: "Wathsala",
    groom: "Hasitha",
  },
  parents: {
    bride: ["Mr. K.M.G. Illukkumbura", "&", "Mrs. A.G.S. Kumari"],
    groom: ["Mr. M.G. Rathnayake", "&", "Mrs. W.H.M.I.C. Wijekoon"],
  },
  date: {
    displayNumeric: "23 · 01 · 2027",
    weekday: "Saturday",
    displayLong: "23rd January 2027",
    countdownTarget: "2027-01-23T18:00:00+05:30",
  },
  time: {
    ceremony: "6:00 PM – 11:00 PM",
  },
  venue: {
    name: "The Grand Mountain Hotel",
    hall: "Royal Paradise Hall",
    city: "Matale",
    mapQuery: "The Grand Mountain Hotel, Matale, Sri Lanka",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=The+Grand+Mountain+Hotel+Matale+Sri+Lanka",
  },
  // Add { name, phone } entries to show the "Or call us" block.
  rsvpContacts: [] as { name: string; phone: string }[],
} as const;

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;

/** Capitalises names typed (or linked) in all lowercase; leaves any other casing untouched. */
export function formatGuestName(name: string) {
  const trimmed = name.trim().replace(/\s+/g, " ");
  if (trimmed !== trimmed.toLowerCase()) return trimmed;
  return trimmed.replace(/(^|[\s.&-])(\p{Ll})/gu, (_, before, letter) => before + letter.toUpperCase());
}

/** Guest name combined with its prefix. Never includes the greeting word "Dear". */
export function getDisplayName(prefix: string | null, name: string) {
  const guest = formatGuestName(name);
  if (!guest) return "";
  if (!prefix || prefix === "Dear") return guest;
  if (prefix === "Family") return `${guest} and Family`;
  return `${prefix} ${guest}`;
}

/** {baseURL}/{guestName}, plus ?prefix= when the website needs it to show the full display name. */
export function getGuestLink(baseUrl: string, prefix: string, name: string) {
  const guest = formatGuestName(name);
  if (!guest) return "";
  // Use a lowercase URL only when the original casing can be restored from it.
  const lower = guest.toLowerCase();
  const slug = encodeURIComponent(formatGuestName(lower) === guest ? lower : guest);
  const query = prefix === "Dear" ? "" : `?prefix=${encodeURIComponent(prefix)}`;
  return `${baseUrl}/${slug}${query}`;
}

/** Reads the guest from /{guestName} (or ?name=) and ?prefix=. */
export function getGuestFromLocation({ pathname, search }: { pathname: string; search: string }) {
  const params = new URLSearchParams(search);
  let name = params.get("name") || pathname.replace(/^\/+|\/+$/g, "");
  if (!params.get("name")) {
    try {
      name = decodeURIComponent(name);
    } catch {
      // Malformed link: show the text as it is instead of crashing.
    }
  }
  return getDisplayName(params.get("prefix"), name);
}
