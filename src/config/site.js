// Business details used across the website (and in index.html for Google).

// The live website address, no trailing slash. Used for Google and link previews.
export const SITE_URL = 'https://www.playtimerentals.in';
export const BUSINESS_NAME = 'PlayTime Rentals';

// Shown in the footer, on the policy pages and on About.
// If you register (Udyam/MSME or GST), add it here, e.g.
// 'Udyam registered · UDYAM-AP-00-0000000 · Visakhapatnam, Andhra Pradesh'.
export const BUSINESS_LINE = 'Owner-operated in Visakhapatnam, Andhra Pradesh';

// The date the policy pages were last changed. Update it whenever you edit them.
export const POLICIES_UPDATED = '28 November 2026';

// Business WhatsApp number: digits only, country code first (the format wa.me expects).
export const WHATSAPP_NUMBER = '916281496238';
export const PHONE_DISPLAY = '+91 62814 96238';
export const INSTAGRAM_URL = 'https://www.instagram.com/playtime.rentals/';

export const whatsappLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const AREAS = [
  'MVP Colony', 'Madhurawada', 'Gajuwaka', 'Rushikonda',
  'PM Palem', 'Seethammadhara', 'Dwaraka Nagar', 'Yendada',
];

// What comes with every rental. Shown on the plans, the booking step and the rental agreement.
export const INCLUDED = [
  'PS5 console',
  '2 DualSense controllers',
  'GTA VI included',
  'Free delivery, setup & pickup',
  'Zero deposit',
];
