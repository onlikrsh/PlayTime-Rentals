import LegalPageLayout from './LegalPageLayout';
import { AREAS } from '../../config/site';

export default function DeliveryPolicy() {
  return (
    <LegalPageLayout
      title="Delivery Areas & Policy"
      path="/delivery-policy"
      description={`Free PS5 delivery, setup and pickup across Vizag: ${AREAS.join(', ')} and more. Two controllers and GTA VI included.`}
      policy
    >
      <h3>Free Delivery Zones</h3>
      <p>PlayTime Rentals provides comprehensive and free PS5 console delivery across every major residential footprint within Visakhapatnam, including:</p>
      <ul>
         <li>MVP Colony</li>
         <li>Madhurawada & Yendada</li>
         <li>Seethammadhara</li>
         <li>PM Palem</li>
         <li>Gajuwaka</li>
         <li>Rushikonda & Dwaraka Nagar</li>
      </ul>
      <h3>What We Deliver</h3>
      <p>A PS5 console, two DualSense controllers, HDMI and power cables, with GTA VI and other games ready to play.</p>
      <h3>Setup Protocol</h3>
      <p>Our logistical operators will personally install and test the console on your primary television or monitor to establish working fidelity prior to commencing the rental duration.</p>
    </LegalPageLayout>
  );
}
