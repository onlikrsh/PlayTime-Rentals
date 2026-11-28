import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { AREAS, BUSINESS_NAME, INSTAGRAM_URL, SITE_URL, WHATSAPP_NUMBER } from './src/config/site.js'
import { defaultPricing } from './src/config/pricing.js'
import { formatINR, planName } from './src/lib/booking.js'
import { HOME_TITLE, homeDescription } from './src/lib/seo.js'

// Makes `npm run dev` behave like Vercel: /api/* runs the functions in api/,
// and /admin serves the admin app.
function devServer() {
  return {
    name: 'playtime-dev-server',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, '')
      for (const [key, value] of Object.entries(env)) process.env[key] ??= value

      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split('?')[0]
        if (path === '/admin' || path.startsWith('/admin/')) {
          req.url = '/admin.html'
          return next()
        }
        const fn = path.match(/^\/api\/([a-z-]+)$/)?.[1]
        if (!fn) return next()
        try {
          const { default: handler } = await server.ssrLoadModule(`/api/${fn}.js`)
          await handler(req, res)
        } catch (err) {
          server.ssrFixStacktrace(err)
          console.error(err)
          res.statusCode = 500
          res.end(JSON.stringify({ error: err.message }))
        }
      })
    },
  }
}

// Fills in the home page's <head> for Google and link previews (WhatsApp, Instagram):
// title, description, canonical address, preview image and business details with prices.
// Everything comes from src/config, so changing a price or the address there updates it.
const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function seoHead() {
  const { plans } = defaultPricing
  const url = `${SITE_URL}/`
  const description = homeDescription(plans)
  const image = `${SITE_URL}/og-image.jpg`
  const prices = plans.map(p => p.price)
  const business = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#business`,
        name: BUSINESS_NAME,
        description,
        url,
        logo: `${SITE_URL}/logo-512.png`,
        image,
        telephone: `+${WHATSAPP_NUMBER}`,
        priceRange: `${formatINR(Math.min(...prices))}–${formatINR(Math.max(...prices))}`,
        currenciesAccepted: 'INR',
        address: { '@type': 'PostalAddress', addressLocality: 'Visakhapatnam', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' },
        areaServed: [{ '@type': 'City', name: 'Visakhapatnam' }, ...AREAS.map(name => ({ '@type': 'Place', name: `${name}, Visakhapatnam` }))],
        sameAs: [INSTAGRAM_URL],
        makesOffer: plans.map(p => ({
          '@type': 'Offer',
          name: `PS5 rental, ${planName(p.days)}: GTA VI and 2 controllers included`,
          price: p.price,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#pricing`,
          itemOffered: {
            '@type': 'Service',
            name: `PS5 console rental in Vizag for ${planName(p.days).toLowerCase()}`,
            description: 'PS5 console with two DualSense controllers and GTA VI. Free delivery, setup and pickup across Visakhapatnam. Zero deposit.',
          },
        })),
      },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: BUSINESS_NAME, url, publisher: { '@id': `${SITE_URL}/#business` } },
    ],
  }
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
  return [
    `<title>${escapeHtml(HOME_TITLE)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', 'index, follow'),
    `<link rel="canonical" href="${url}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', BUSINESS_NAME),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', HOME_TITLE),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'PS5 rental in Vizag with GTA VI and 2 controllers included'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', HOME_TITLE),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
    `<script type="application/ld+json">${JSON.stringify(business).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

function seoTags() {
  const marker = /<!-- seo:[^>]*-->/
  return {
    name: 'playtime-seo',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => (marker.test(html) ? html.replace(marker, seoHead()) : html),
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devServer(), seoTags()],
  build: {
    rolldownOptions: {
      input: { main: 'index.html', admin: 'admin.html' },
    },
  },
})
