import LegalPageLayout from './LegalPageLayout';
import { defaultPricing } from '../../config/pricing';
import { formatINR, planName } from '../../lib/booking';

export default function TermsAndConditions() {
  const { plans, extraDayPrice, lateFeePerDay } = defaultPricing;
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      path="/terms-and-conditions"
      description="Terms for renting a PS5 from PlayTime Rentals in Vizag: rental plans, extensions, late returns and liability."
      policy
    >
      <h3>1. Acceptance of Terms</h3>
      <p>By accessing and utilizing PlayTime Rentals for PS5 gaming console services within Vizag, you agree to comply with and be bound by these functional terms.</p>
      <h3>2. Rental Plans</h3>
      <p>Rentals are offered as {plans.map(p => `${planName(p.days)} (${formatINR(p.price)})`).join(', ')}. Every plan includes two DualSense controllers and GTA VI. Each rental runs from 10:00 AM on the start day to 10:00 AM on the return day.</p>
      <h3>3. Extensions & Late Returns</h3>
      <p>Rentals can be extended for {formatINR(extraDayPrice)} per extra day, subject to availability, if requested at least 4 hours before the return time. Late returns without notice are charged {formatINR(lateFeePerDay)} per extra day.</p>
      <h3>4. Liability & Damage</h3>
      <p>The renter assumes full liability for the hardware condition during the agreed rental period. Any physical tampering or damages to the PlayStation 5 console or controllers will incur immediate replacement or repair charges.</p>
      <h3>5. Governing Law</h3>
      <p>These terms and conditions are governed by operations primarily within the jurisdiction of Visakhapatnam, Andhra Pradesh.</p>
    </LegalPageLayout>
  );
}
