import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { formatINR, planName } from '../lib/booking';
import { INCLUDED } from '../config/site';

// Return day for a plan, e.g. "10 AM, day 4" for 3 days (10 AM day 1 → 10 AM day 4)
const returnDay = (days) => `10 AM, day ${days + 1}`;

export default function PricingCards({ pricing, onChoose }) {
  const plans = pricing.plans;
  // Cheapest per day (the longest plan) gets the "Best value" label
  const bestValue = plans.reduce((best, p) => (p.price / p.days < best.price / best.days ? p : best), plans[0]);
  const week = plans.find(p => p.days === 7);

  return (
    <section id="pricing" className="py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-2">Rental Plans</h2>
          <p className="text-muted">Every plan includes two DualSense controllers and GTA VI. No hidden charges.</p>
        </div>

        <div className={`grid grid-cols-1 gap-6 ${plans.length > 3 ? 'md:grid-cols-4 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
          {plans.map((plan, index) => {
            const popular = plans.length > 1 && plan === bestValue;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={plan.days}
                className={cn(
                  "relative flex flex-col p-8 glass group hover:border-accent transition-colors duration-300",
                  popular ? "border-accent ring-1 ring-accent" : "border-border"
                )}
              >
                {popular && (
                  <div className="absolute -top-3 left-8 bg-accent text-white text-[10px] font-bold px-3 py-1 tracking-widest uppercase">
                    BEST VALUE
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-sm font-bold text-muted mb-2 tracking-wider uppercase">{planName(plan.days)}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{formatINR(plan.price)}</span>
                  </div>
                  <p className="text-sm text-muted font-medium mt-1">
                    {formatINR(Math.round(plan.price / plan.days))}/day · 10 AM day 1 → {returnDay(plan.days)}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {INCLUDED.map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onChoose(plan.days)}
                  className={cn(
                    "w-full py-4 font-bold tracking-wider transition-colors uppercase text-sm",
                    popular ? "bg-accent hover:bg-accent-hover text-white" : "border-2 border-border hover:border-foreground text-foreground"
                  )}
                >
                  CHOOSE {planName(plan.days)}
                </button>

              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-muted">
          Need it longer? Extend any rental for <span className="font-bold text-foreground">{formatINR(pricing.extraDayPrice)} per extra day</span>, subject to availability.
          {week && ` Extending up to 7 days in total never costs more than the ${formatINR(week.price)} 1-week plan.`}
        </p>
      </div>
    </section>
  );
}
