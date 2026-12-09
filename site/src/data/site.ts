// The business's name, address, phone and hours: written here ONCE.
// Every page, the header, the footer and the LocalBusiness schema read from this file, so the
// details stay character-for-character identical everywhere (match Google Business Profile exactly).

export const site = {
  name: 'Example Business',
  legalName: 'Example Business LLC', // for the footer ownership line; some industries require it
  tagline: 'One plain sentence about who you help and where.',
  url: 'https://www.example.com', // keep in sync with `site` in astro.config.mjs
  // schema.org type: Dentist, MedicalBusiness, ProfessionalService, RealEstateAgent, LocalBusiness…
  schemaType: 'LocalBusiness',
  phone: '(361) 555-0100',
  phoneHref: 'tel:+13615550100',
  email: 'hello@example.com',
  address: {
    street: '123 Example St, Suite 100',
    city: 'Corpus Christi',
    region: 'TX',
    postalCode: '78401',
    country: 'US',
  },
  geo: { lat: 27.8006, lng: -97.3964 },
  areaServed: ['Corpus Christi', 'Portland', 'Robstown'],
  hours: [
    // schema.org day names; times in 24h
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '17:00' },
    { days: ['Friday'], opens: '08:00', closes: '12:00' },
  ],
  hoursText: 'Mon–Thu 8 a.m.–5 p.m. · Fri 8 a.m.–noon',
  // The primary action: label from brand-brief §7, href to the booking link, phone or /contact/.
  cta: { label: 'Book a visit', href: '/contact/' },
  sameAs: [
    // Google Business Profile, Facebook, Instagram, industry directories
  ] as string[],
  // Required notices for the footer, from brand/industry.md (license lines, disclaimers, crisis
  // notice, Equal Housing Opportunity, TREC links…). Plain text or { label, href }.
  notices: [] as Array<string | { label: string; href: string }>,
};

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    '@id': `${site.url}/#business`,
    name: site.name,
    url: `${site.url}/`,
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}
