// Default prices. Once prices are saved from the admin app (/admin → Prices),
// the saved ones are used instead and this file is only a fallback.
// The website's Google listing (title, description and price info in index.html)
// is built from this file, so keep it in step with the admin app's prices.
//
// Every plan includes the PS5, two DualSense controllers and GTA VI.
export const defaultPricing = {
  plans: [
    { days: 2, price: 2500 },
    { days: 3, price: 3200 },
    { days: 7, price: 6000 },
  ],
  extraDayPrice: 1000,  // extending a rental (asked for in advance), per extra day
  lateFeePerDay: 1500,  // returned late without telling us, per day
};

const isPositive = (n) => Number.isFinite(n) && n > 0;
const isPlan = (p) => Number.isInteger(p?.days) && p.days >= 1 && isPositive(p?.price);

// Saved prices with anything missing filled in from the defaults. Prices saved
// before plans existed (the old per-day prices) are ignored.
export function withDefaults(saved) {
  const plans = Array.isArray(saved?.plans) && saved.plans.length > 0 && saved.plans.every(isPlan)
    ? saved.plans
    : defaultPricing.plans;
  return {
    plans: plans.map(({ days, price }) => ({ days, price })).sort((a, b) => a.days - b.days),
    extraDayPrice: isPositive(saved?.extraDayPrice) ? saved.extraDayPrice : defaultPricing.extraDayPrice,
    lateFeePerDay: isPositive(saved?.lateFeePerDay) ? saved.lateFeePerDay : defaultPricing.lateFeePerDay,
  };
}
