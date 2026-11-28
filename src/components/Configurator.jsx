import { formatINR, planName } from '../lib/booking';
import { whatsappLink, INCLUDED } from '../config/site';
import { haptic } from '../lib/haptics';
import { Check, MessageCircle } from 'lucide-react';

// Step 02: pick a plan. Two controllers and GTA VI come with every plan.
export default function Configurator({ plan, setPlanDays, pricing, onConfirm }) {
  const totalPrice = plan.price;

  return (
    <div id="accessories" className="glass p-8 border border-border h-full flex flex-col scroll-mt-24">
      <div className="mb-8">
         <p className="text-[10px] font-bold text-muted tracking-widest uppercase mb-2">STEP 02</p>
         <h2 className="text-2xl font-bold tracking-tight uppercase">Choose Your Plan</h2>
      </div>

      <div className="flex-1 space-y-10 mb-8">

        {/* Plans */}
        <div className="space-y-4">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold tracking-widest uppercase text-muted">DURATION</span>
            <span className="text-2xl font-bold uppercase">{planName(plan.days)}</span>
          </div>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Rental plan">
            {pricing.plans.map(p => {
              const selected = p.days === plan.days;
              return (
                <button
                  key={p.days}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setPlanDays(p.days);
                    haptic();
                  }}
                  className={`p-3 sm:p-4 border text-left transition-colors rounded-sm ${selected ? 'border-accent bg-accent/10 ring-1 ring-accent' : 'border-border/50 bg-muted/5 hover:border-accent'}`}
                >
                  <span className="block text-[10px] font-bold tracking-widest uppercase text-muted">{planName(p.days)}</span>
                  <span className="block text-lg sm:text-xl font-bold mt-1">{formatINR(p.price)}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[10px] font-medium text-muted tracking-widest uppercase">
            Need longer? Extend for {formatINR(pricing.extraDayPrice)}/extra day
          </p>
        </div>

        {/* Included with every plan */}
        <div className="space-y-3">
          <p className="text-xs font-bold tracking-widest uppercase text-muted">INCLUDED WITH EVERY PLAN</p>
          <ul className="p-4 bg-muted/5 border border-border/50 rounded-sm space-y-3">
            {INCLUDED.map(item => (
              <li key={item} className="flex items-center gap-4 text-sm font-bold tracking-wide uppercase">
                <Check className="w-5 h-5 text-accent shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="pt-6 border-t border-border mt-auto">
        <div className="flex justify-between items-end mb-6">
          <span className="text-xs font-bold text-muted tracking-widest uppercase">GRAND TOTAL</span>
          <div className="text-right">
             <span className="block text-3xl font-bold">{formatINR(totalPrice)}</span>
             <span className="text-[10px] text-muted uppercase tracking-wider">inc. all taxes & delivery</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => {
              onConfirm({ days: plan.days, totalPrice });
            }}
            className="flex-1 bg-accent hover:bg-accent-hover text-white py-4 font-bold tracking-wider transition-colors uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            CONFIRM BOOKING
          </button>

          <button
            onClick={() => {
              window.open(whatsappLink(`Hi, I'd like to book a PS5 for ${planName(plan.days).toLowerCase()} (${formatINR(totalPrice)}) with 2 controllers and GTA VI.`), '_blank');
            }}
            className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 font-bold tracking-wider transition-colors uppercase flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" /> BOOK VIA WHATSAPP
          </button>
        </div>
      </div>
    </div>
  );
}
