// Every project shown on the sphere, in the work index and in the centre card.
// `shots` are screenshots of each site's homepage (first) and a section further down.
// `url: null` marks a project that is not live yet: it links to its repository instead.

const files = import.meta.glob('./shots/*.jpg', { eager: true, query: '?url', import: 'default' })
const shot = (name) => files[`./shots/${name}.jpg`]

export const projects = [
  {
    id: 'yazilnow',
    name: 'Yazilnow',
    kind: 'Booking app · Web',
    blurb: 'Salon, barber and spa booking for Baku. Book a master in four steps.',
    url: 'https://yazilnow.az',
    repo: 'https://github.com/Fqasimov/barbers',
    shots: [shot('yazilnow'), shot('yazilnow-b')],
  },
  {
    id: 'freshness',
    name: 'Freshness to your home',
    kind: 'Food delivery · Web + App',
    blurb: 'Premium food delivery in Baku: website, customer app and the API behind both.',
    url: 'https://freshness.az',
    repo: 'https://github.com/Fqasimov/freshnesstoyourhome',
    shots: [shot('freshness'), shot('freshness-b')],
  },
  {
    id: 'saintaslan',
    name: 'Saint Aslan',
    kind: 'Couture house · Web',
    blurb: 'A couture house from Azerbaijan, in stock in Baku and Dubai.',
    url: 'https://fqasimov.github.io/saintaslan/',
    repo: 'https://github.com/Fqasimov/saintaslan',
    shots: [shot('saintaslan'), shot('saintaslan-b')],
  },
  {
    id: 'noor',
    name: 'Noor Textile',
    kind: 'Home textiles · Web + CMS',
    blurb: 'Hand-embroidered cushions, tablecloths and runners, with a catalogue managed in a CMS.',
    url: 'https://fqasimov.github.io/noor_textile/',
    repo: 'https://github.com/Fqasimov/noor_textile',
    shots: [shot('noor'), shot('noor-b')],
  },
  {
    id: 'joli',
    name: 'Joli Collection',
    kind: 'Bridal & evening · Web',
    blurb: 'Bridal, evening and classic gowns, ordered through WhatsApp. Motion built with Remotion.',
    url: 'https://fqasimov.github.io/portfolio/work/joli-collection/',
    repo: null,
    shots: [shot('joli'), shot('joli-b')],
  },
  {
    id: 'ishique',
    name: 'Ishique',
    kind: 'Candle atelier · Web',
    blurb: 'A handmade candle atelier in Baku. Light, made by hand.',
    url: 'https://fqasimov.github.io/ishique/',
    repo: 'https://github.com/Fqasimov/ishique',
    shots: [shot('ishique'), shot('ishique-b')],
  },
  {
    id: 'tagcake',
    name: 'Tag Cake',
    kind: 'Bakery · Web',
    blurb: 'Stuffed cookies and cakes, from marshmallow to chocolate.',
    url: 'https://fqasimov.github.io/tag-cake/',
    repo: 'https://github.com/Fqasimov/tag-cake',
    shots: [shot('tagcake'), shot('tagcake-b')],
  },
  {
    id: 'natalaundry',
    name: 'Nata Laundry',
    kind: 'Garment care · Web + App',
    blurb: 'Pickup, cleaning and delivery of your wardrobe, with an app to track every order.',
    url: 'https://fqasimov.github.io/natalaundry/',
    repo: 'https://github.com/Fqasimov/natalaundry',
    shots: [shot('natalaundry'), shot('natalaundry-b')],
  },
  {
    id: 'unitedcrafts',
    name: 'The United Crafts',
    kind: 'Corporate gifts · Web',
    blurb: 'Custom corporate gifts, from concept and packaging to production.',
    url: 'https://fqasimov.github.io/unitedcrafts.az/',
    repo: 'https://github.com/Fqasimov/unitedcrafts.az',
    shots: [shot('unitedcrafts'), shot('unitedcrafts-b')],
  },
  {
    id: 'bestboya',
    name: 'Best Boya',
    kind: 'Paint manufacturer · Coming soon',
    blurb: 'Paints, varnishes and coatings with German technology. Website in progress.',
    url: null,
    repo: 'https://github.com/Fqasimov/bestboya',
    shots: [shot('bestboya'), shot('bestboya-b')],
  },
]

export const linkOf = (p) => p.url ?? p.repo
