// Page title, description and canonical link for each page of the website.
// index.html holds the home page's versions for the first load (built from the
// same functions in vite.config.js); this keeps them right as visitors move between pages.
import { useEffect } from 'react';
import { BUSINESS_NAME, SITE_URL } from '../config/site.js';
import { defaultPricing } from '../config/pricing.js';
import { formatINR, planName } from './booking.js';

// "2 Days ₹2,500 · 3 Days ₹3,200 · 1 Week ₹6,000"
export const planSummary = (plans = defaultPricing.plans) =>
  plans.map((p) => `${planName(p.days)} ${formatINR(p.price)}`).join(' · ');

export const HOME_TITLE = `PS5 Rental in Vizag with GTA VI | ${BUSINESS_NAME}`;
export const homeDescription = (plans = defaultPricing.plans) =>
  `Rent a PS5 in Vizag with GTA VI and 2 controllers included: ${planSummary(plans)}. Zero deposit, free home delivery.`;

function setMeta(selector, attribute, value) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    tag.setAttribute(key, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute(attribute, value);
}

// useSeo({ title: 'Privacy Policy', description: '…', path: '/privacy-policy' })
// Leave out `title` for the home page. `noindex` keeps a page out of Google (e.g. "page not found").
export function useSeo({ title, description, path, noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${BUSINESS_NAME} Vizag` : HOME_TITLE;
    const text = description || homeDescription();
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', 'content', text);
    // A page kept out of Google gets no canonical address
    if (noindex) document.head.querySelector('link[rel="canonical"]')?.remove();
    else setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', text);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="robots"]', 'content', noindex ? 'noindex' : 'index, follow');
  }, [title, description, path, noindex]);
}
