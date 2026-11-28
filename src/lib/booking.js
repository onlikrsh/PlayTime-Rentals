// Booking rules shared by the website, the admin panel and the /api functions,
// so keep this file free of browser-only and Node-only APIs.
//
// Dates are 'yyyy-MM-dd' strings. A rental of N days runs from `start` to `end`
// (start + N). The console comes back on the morning of `end`, so that day is free
// for the next customer: 13 Oct → 23 Oct blocks 13–22 Oct on the calendars.
// Dates blocked by hand ("Block dates") include both the first and the last day.

export function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export const rentalEnd = (start, days) => addDays(start, days);

// The days a booking keeps the console: from the start date to the day before it's returned.
export const bookedDays = (start, end) => ({ start, end: addDays(end, -1) });

// Customers always book 10:00 AM to 10:00 AM; the admin app can set other times.
export const DEFAULT_TIME = '10:00';

// '10:00' → '10 AM', '14:30' → '2:30 PM'
export function formatTime(time = DEFAULT_TIME) {
  const [h, m] = (time || DEFAULT_TIME).split(':').map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h >= 12 ? 'PM' : 'AM'}`;
}

export const isValidTime = (time) => typeof time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);

// Whole days from one date to another, e.g. '2026-10-20' → '2026-10-23' is 3.
export const daysBetween = (start, end) => Math.round((Date.parse(end) - Date.parse(start)) / 86400000);

export const isValidDate = (iso) =>
  typeof iso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(iso) && addDays(iso, 0) === iso;

// Today's date in India, whatever timezone the code runs in.
export const todayIST = () => new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

export const rangesOverlap = (a, b) => a.start <= b.end && b.start <= a.end;

// First block that overlaps `range`, skipping the block with id `ignoreId` (a booking's own block).
export const findClash = (blocks, range, ignoreId) =>
  blocks.find((b) => (!ignoreId || b.id !== ignoreId) && rangesOverlap(range, b));

// '2 Days', '3 Days', '1 Week', '2 Weeks'
export const planName = (days) =>
  days % 7 === 0 ? `${days / 7} Week${days > 7 ? 's' : ''}` : `${days} Day${days === 1 ? '' : 's'}`;

// The plan a customer can book for exactly this many days, or undefined.
export const findPlan = (pricing, days) => pricing.plans.find((p) => p.days === days);

// Price for a rental of `days` days. `pricing.plans` is sorted shortest first.
//   • A plan's length costs the plan price (2 days → ₹2,500).
//   • Any other length is the longest plan that fits plus extra days
//     (5 days → 3-day plan + 2 extra days), but never more than the next plan up
//     (6 days → capped at the 1-week price).
//   • Shorter than the shortest plan (only the admin app can do this) costs the shortest plan.
// Returns { total, plan, extraDays }.
export function quote(pricing, days) {
  const { plans, extraDayPrice } = pricing;
  const exact = findPlan(pricing, days);
  if (exact) return { total: exact.price, plan: exact, extraDays: 0 };

  const base = [...plans].reverse().find((p) => p.days < days) ?? plans[0];
  const extraDays = Math.max(0, days - base.days);
  const total = base.price + extraDays * extraDayPrice;
  const nextUp = plans.find((p) => p.days > days);
  if (nextUp && nextUp.price < total) return { total: nextUp.price, plan: nextUp, extraDays: 0 };
  return { total, plan: base, extraDays };
}

// Opens the pinned spot in Google Maps (app on phones), e.g. for directions on delivery day.
export const mapsLink = ({ lat, lng }) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// "98765 43210", "+91 98765-43210", "098765 43210" → "9876543210"; null if not an Indian mobile number.
export function normalizePhone(input) {
  let digits = String(input ?? '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

// Short booking ID like "PT-7K3QX" (no 0/O/1/I/L so it reads cleanly over WhatsApp).
const REF_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function makeRef() {
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  return 'PT-' + Array.from(bytes, (b) => REF_CHARS[b % REF_CHARS.length]).join('');
}
