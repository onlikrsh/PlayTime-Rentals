import LegalPageLayout from './LegalPageLayout';
import { BUSINESS_LINE, PHONE_DISPLAY, whatsappLink } from '../../config/site';

export default function About() {
  return (
    <LegalPageLayout
      title="About Us"
      path="/about"
      description="PlayTime Rentals rents PS5 consoles across Vizag with GTA VI and two DualSense controllers included, zero deposit and free home delivery."
    >
      <h3>PlayTime Rentals: The Vizag Standard</h3>
      <p>We believe next-generation gaming shouldn't require aggressive financial commitment. PlayTime Rentals was established precisely to offer the premium PS5 experience, devoid of heavy deposits or complex return protocols.</p>
      <h3>What You Get</h3>
      <p>Every rental comes with two DualSense controllers and GTA VI, delivered, set up and collected free across Visakhapatnam.</p>
      <h3>Who We Are</h3>
      <p>{BUSINESS_LINE}. Reach us on WhatsApp at <a href={whatsappLink('Hi PlayTime Rentals, I have a question.')} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY}</a>.</p>
    </LegalPageLayout>
  );
}
