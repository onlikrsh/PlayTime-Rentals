import { useState } from 'react';
import { formatINR, planName, quote } from '../lib/booking';
import { savePricing } from './data';
import { tell } from './dialogs';
import { plural } from './format';
import { Button, PageTitle, Section, inputClass, labelClass } from './ui';

// Turns the form's text inputs back into the numbers the website uses.
function cleanPricing(draft) {
  return {
    plans: draft.plans.map(p => ({ days: p.days, price: Math.round(Number(p.price)) })),
    extraDayPrice: Math.round(Number(draft.extraDayPrice)),
    lateFeePerDay: Math.round(Number(draft.lateFeePerDay)),
  };
}

function PriceField({ label, value, onChange }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <input type="number" inputMode="numeric" min="1" required value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </div>
  );
}

export default function PricesTab({ pricing }) {
  const [draft, setDraft] = useState(() => structuredClone(pricing));
  const [calcDays, setCalcDays] = useState(3);
  const [state, setState] = useState('idle'); // idle | saving | saved

  const edit = (next) => {
    setDraft(next);
    setState('idle');
  };
  const setPlanPrice = (i, price) => edit({ ...draft, plans: draft.plans.map((p, j) => (j === i ? { ...p, price } : p)) });

  const clean = cleanPricing(draft);
  const valid = clean.plans.every(p => p.price > 0) && clean.extraDayPrice > 0 && clean.lateFeePerDay > 0;
  const calc = valid ? quote(clean, calcDays) : null;

  const save = async (e) => {
    e.preventDefault();
    if (!valid) return;
    setState('saving');
    try {
      await savePricing(clean);
      setDraft(structuredClone(clean));
      setState('saved');
    } catch (err) {
      await tell(err.message);
      setState('idle');
    }
  };

  return (
    <form onSubmit={save}>
      <PageTitle kicker="Website" title="Prices" />

      <Section title="Rental plans · 2 controllers & GTA VI included">
        <div className="glass p-5 space-y-3">
          {draft.plans.map((plan, i) => (
            <PriceField key={plan.days} label={`${planName(plan.days)} (₹)`} value={plan.price} onChange={(value) => setPlanPrice(i, value)} />
          ))}
        </div>
      </Section>

      <Section title="Extensions & late returns">
        <div className="glass p-5 space-y-3">
          <PriceField label="Extra day, asked in advance (₹)" value={draft.extraDayPrice} onChange={(value) => edit({ ...draft, extraDayPrice: value })} />
          <PriceField label="Late return without notice, per day (₹)" value={draft.lateFeePerDay} onChange={(value) => edit({ ...draft, lateFeePerDay: value })} />
        </div>
      </Section>

      <Section title="Price calculator">
        <div className="glass p-5">
          <div className="flex justify-between items-end mb-2">
            <span className={labelClass}>Duration</span>
            <span className="text-2xl font-bold">{calcDays} DAY{calcDays === 1 ? '' : 'S'}</span>
          </div>
          <input
            type="range" min="1" max="21" value={calcDays}
            aria-label="Days"
            onChange={(e) => setCalcDays(Number(e.target.value))}
            className="w-full h-2 bg-muted/20 rounded-full appearance-none cursor-pointer accent-accent mb-4"
          />
          <div className="flex justify-between items-end pt-4 border-t border-border">
            <span className="text-xs font-bold text-muted tracking-widest uppercase">
              Customer pays
              {calc && <span className="block mt-1 normal-case tracking-normal font-medium">{planName(calc.plan.days)} plan{calc.extraDays > 0 && ` + ${plural(calc.extraDays, 'extra day')}`}</span>}
            </span>
            <span className="text-3xl font-bold">{calc ? formatINR(calc.total) : '–'}</span>
          </div>
        </div>
      </Section>

      <div className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] bg-background py-3 border-t border-border">
        <Button type="submit" disabled={!valid || state === 'saving'} className="w-full py-4">
          {state === 'saving' ? 'Saving…' : state === 'saved' ? '✓ Saved · live on the website within a minute' : 'Save prices'}
        </Button>
      </div>
    </form>
  );
}
