// Static page generator for ANDIVIDUM INC.
// Usage (from project root):  node tools/build.mjs
// - Generates all inner pages (products, gallery, about, ...) with a shared header/footer.
// - Re-syncs only the header/footer of index.html; the home page body is hand-edited.
// - Gallery and quote wizard on inner pages are extracted from index.html (see markers).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, c) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), c, 'utf8');
};

const SITE = {
  name: 'ANDIVIDUM INC.',
  url: 'https://www.andividum.com',
  phone: '(437) 970-0577',
  tel: '+14379700577',
  email: 'info@andividum.com',
  street: '2087 Dundas St E # 101',
  city: 'Mississauga',
  region: 'ON',
  postal: 'L4X 2V7',
};

// ---------- assets reused from the existing home page ----------
const indexSrc = read('index.html');
const LOGO = 'img/logo.png';
const cardImgs = [...indexSrc.matchAll(/class="rf-svc-img"><img[^>]*src="([^"]+)"/g)].map((m) => m[1]);

// ---------- product data ----------
const PRODUCTS = [
  {
    slug: 'sliding-glass-systems',
    name: 'Sliding Glass Systems',
    quote: 'Sliding Glass Systems',
    eyebrow: 'Multi-track panels',
    img: cardImgs[0],
    short: 'Slim aluminum frames and large glass panels that glide open to merge your terrace with the living space.',
    title: 'Sliding Glass Systems for Terraces & Winter Gardens | ANDIVIDUM INC.',
    desc: 'Made-to-measure aluminum sliding glass systems for terraces, patios and winter gardens. Open up your outdoor room in summer, close it against wind and rain.',
    intro: [
      'A sliding glass system turns a terrace into a room you can open or close in seconds. Large glass panels run on precise aluminum tracks, so you get a wide, clear view when you want it and a calm, sheltered space when the weather turns.',
      'Every installation is made to measure for your opening, so the panel layout, track configuration and finish are planned around your home rather than picked from a fixed kit.',
    ],
    bestFor: [
      ['Terraces & patios', 'Extend the season outdoors without losing the open feel.'],
      ['Winter gardens', 'Create flexible glazed walls for a bright, adaptable glass room.'],
      ['Covered dining areas', 'Keep out wind and rain while keeping the view.'],
      ['Pool & garden pavilions', 'Open the whole front on warm days.'],
    ],
    features: [
      ['Panoramic views', 'Large glass panels and slim aluminum profiles keep sightlines open.'],
      ['Smooth operation', 'Panels slide on precision tracks for easy, quiet movement.'],
      ['Made to measure', 'Panel count and layout are planned around your opening.'],
      ['Durable aluminum', 'Powder-coated aluminum frames built for outdoor use.'],
      ['Safety glass', 'Glass options selected for safety and comfort.'],
      ['Flexible use', 'Open fully in summer, close the space on cooler days.'],
    ],
    options: ['Clear or tinted glass', 'Single or multi-track layouts', 'Standard and custom RAL colours', 'Integrated shading', 'LED lighting'],
    faqs: [
      ['Can sliding glass be added to an existing terrace?', 'In most cases yes. We review your existing structure during the consultation and measure the opening so the system fits precisely.'],
      ['How many panels can one system have?', 'The layout depends on the width of your opening and how you want it to open. We propose the best configuration during the consultation.'],
      ['Is it the same as a winter garden?', 'Not quite. Sliding glass systems form flexible glazed walls. A winter garden adds a glazed roof and a full enclosure. They can also be combined.'],
    ],
    related: ['winter-garden-glazing', 'glass-wall-systems'],
  },
  {
    slug: 'winter-garden-glazing',
    name: 'Winter Garden Glazing',
    quote: 'Winter Garden Glazing',
    eyebrow: 'Full glass enclosures',
    img: cardImgs[1],
    short: 'Aluminum profiles and glass combined into a bright glazed room you can enjoy for most of the year.',
    title: 'Winter Garden Glazing & Glass Rooms | ANDIVIDUM INC.',
    desc: 'Bespoke aluminum and glass winter gardens. Light-filled glazed rooms with made-to-measure profiles, glass roofing and sliding glass walls.',
    intro: [
      'A winter garden is a glazed outdoor room built from slim aluminum profiles and glass. It brings in daylight and garden views, and gives you a sheltered place to relax, dine or simply watch the seasons change.',
      'We plan each winter garden around your house: its size, orientation and how you want to use the space. Roof glazing, side walls, colours and options are chosen together.',
    ],
    bestFor: [
      ['Homes with a terrace', 'Turn an open terrace into a covered, glazed room.'],
      ['Garden living', 'A sheltered spot to enjoy the garden in more weather.'],
      ['Dining & entertaining', 'A bright space for family and guests.'],
      ['Plant lovers', 'A light-filled room for plants and relaxation.'],
    ],
    features: [
      ['Glass roofing', 'Laminated safety glass or polycarbonate roof options.'],
      ['Slim aluminum profiles', 'Strong, low-maintenance frames with a refined look.'],
      ['Sliding glass walls', 'Open the sides in summer with integrated sliding elements.'],
      ['Made to measure', 'Dimensions, roof pitch and layout fit your property.'],
      ['Concealed drainage', 'Rainwater routed discreetly through the structure.'],
      ['Shading & lighting', 'Add comfort and ambience with optional extras.'],
    ],
    options: ['Laminated safety glass (clear or frosted)', 'Polycarbonate roofing', 'Sliding glass side walls', 'Roof shading', 'LED lighting', 'Standard and custom RAL colours'],
    faqs: [
      ['What is the difference between a winter garden and a sunroom?', 'A cold winter garden is a glazed room that extends your living season. Heating, insulation level and use are discussed during the consultation so the right solution is specified for your needs.'],
      ['Do I need a permit?', 'Requirements depend on your municipality and the size of the structure. We will help you understand what is needed for your project.'],
      ['Can I choose the roof glass?', 'Yes. Roof glazing options are part of the specification, and we guide you through the choices that suit your space.'],
    ],
    related: ['sliding-glass-systems', 'glass-wall-systems'],
  },
  {
    slug: 'glass-wall-systems',
    name: 'Glass Wall Systems',
    quote: 'Glass Wall Systems',
    eyebrow: 'Wind & rain protection',
    img: cardImgs[2],
    short: 'Clear glass walls that shield your terrace from wind and rain without blocking the view.',
    title: 'Glass Wall Systems for Wind & Rain Protection | ANDIVIDUM INC.',
    desc: 'Aluminum and glass wall systems that close the sides of terraces and pergolas against wind and rain while keeping a clear view.',
    intro: [
      'Glass wall systems close the sides of your terrace, pergola or covered patio. They block wind and rain, keep out drafts and noise, and leave the view completely clear.',
      'Choose fixed panels, sliding panels or a combination. Each wall is specified for your structure so it looks like part of the architecture.',
    ],
    bestFor: [
      ['Windy terraces', 'Create calm, usable outdoor space on exposed sites.'],
      ['Covered patios', 'Close the sides and keep the open feeling.'],
      ['Pool surrounds', 'Shelter seating and dining areas.'],
      ['Restaurants & venues', 'Extend the usable season of outdoor seating.'],
    ],
    features: [
      ['Clear views', 'Glass keeps the garden and skyline visible.'],
      ['Wind & rain shelter', 'Comfortable outdoor space in more conditions.'],
      ['Fixed or sliding', 'Mix fixed and sliding panels to suit the layout.'],
      ['Slim profiles', 'Minimal aluminum framing for a clean look.'],
      ['Weather-resistant finish', 'Powder-coated aluminum for outdoor use.'],
      ['Made to measure', 'Sized to your structure, down to the details.'],
    ],
    options: ['Fixed and sliding panels', 'Clear or tinted glass', 'Standard and custom RAL colours', 'Side or full-perimeter layouts'],
    faqs: [
      ['Can glass walls be fitted to a pergola or existing roof?', 'Often yes. We check the supporting structure during the consultation and recommend the right fixing approach.'],
      ['Are the panels fixed or can they open?', 'Both are available. Many clients combine fixed panels with sliding sections for ventilation.'],
      ['Will the glass fog or get dirty?', 'Like any glazing it needs occasional cleaning. We provide simple care guidance after installation.'],
    ],
    related: ['sliding-glass-systems', 'winter-garden-glazing'],
  },
  {
    slug: 'aluminum-windows',
    name: 'Aluminum Windows',
    quote: 'Aluminum Windows',
    eyebrow: 'Slim-profile windows',
    img: cardImgs[3],
    short: 'Slim aluminum windows and glazed openings designed around the architecture of your home.',
    title: 'Aluminum Windows | ANDIVIDUM INC.',
    desc: 'Architectural aluminum windows and custom glazed openings with slim sightlines and custom colour finishes.',
    intro: [
      'Aluminum windows give a home crisp lines, slim frames and generous glass. They suit contemporary and classic architecture alike, and can be finished in the colour that works with your facade.',
      'Tell us about your project and we will advise on opening types, glass and finishes for your property.',
    ],
    bestFor: [
      ['Modern homes', 'Slim sightlines and large glazed areas.'],
      ['Renovations', 'Upgrade existing openings with a refined look.'],
      ['Extensions', 'Match windows to new glazed structures.'],
      ['Commercial spaces', 'Durable frames for demanding use.'],
    ],
    features: [
      ['Slim frames', 'More glass, more light, less frame.'],
      ['Strong & durable', 'Aluminum is stable and low-maintenance.'],
      ['Custom colours', 'Finish options to suit your facade.'],
      ['Made to measure', 'Sized for your exact openings.'],
    ],
    options: ['Various opening types', 'Standard and custom RAL colours', 'Glass options on request'],
    faqs: [
      ['Which opening types are available?', 'Available opening types are confirmed during your consultation based on your project.'],
      ['Can windows match my winter garden or glass walls?', 'Yes. We can coordinate colours and profiles across the whole project.'],
    ],
    related: ['sliding-glass-systems', 'winter-garden-glazing'],
  },
];
const bySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

// ---------- shared pieces (shared layout system, see css/site.css) ----------
const ARROW = '<span class="ico"><svg fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const rfBtn = (href, text, cls = '') => `<a class="rf-btn ${cls}" href="${href}"><span>${text}</span>${ARROW}</a>`;
const rfHead = (sub, title, lead = '', dark = false) =>
  `<div class="rf-head"><div><span class="rf-sub${dark ? ' on-dark' : ''}" data-reveal>${sub}</span><h2 class="rf-h2" data-split>${title}</h2></div>${lead ? `<p class="rf-lead" data-reveal style="--d:.2s">${lead}</p>` : ''}</div>`;
const sec = (inner, cls = 'rf-gap pt-0 bg-white', narrow = '') =>
  `<section class="${cls}"><div class="rf-container${narrow ? ' ' + narrow : ''}">${inner}</div></section>`;

// ---------- navigation ----------
const NAV = [
  ['Home', 'index.html', 'home'],
  ['Gallery', 'gallery.html', 'gallery'],
  ['About', 'about.html', 'about'],
  ['How It Works', 'how-it-works.html', 'how'],
  ['Contact', 'contact.html', 'contact'],
];

const PHONE_ICON = '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z"></path></svg>';

function header(active) {
  const link = (label, href, key) =>
    key === active
      ? `<a class="text-brand-gold font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-brand-gold" aria-current="page" href="${href}">${label}</a>`
      : `<a class="hover:text-brand-gold transition-colors" href="${href}">${label}</a>`;
  const productsActive = active === 'products';
  const dd = PRODUCTS.map(
    (p) => `<a class="block px-3 py-2 rounded-lg text-sm hover:bg-brand-gold-light hover:text-brand-gold transition-colors" href="products/${p.slug}.html">${p.name}</a>`
  ).join('\n');
  const mob = PRODUCTS.map(
    (p) => `<a class="hover:text-brand-gold py-1 mobile-link pl-4 text-sm text-muted" href="products/${p.slug}.html">— ${p.name}</a>`
  ).join('\n');
  const navDesktop = [
    link('Home', 'index.html', 'home'),
    `<div class="relative group py-2" data-purpose="navigation-dropdown">
<a class="inline-flex items-center gap-1.5 hover:text-brand-gold transition-colors ${productsActive ? 'text-brand-gold font-semibold' : ''}" href="products.html" aria-haspopup="true"><span>Products</span>
<svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"></path></svg></a>
<div class="absolute top-full left-0 w-64 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto transition-all duration-200 ease-out z-50">
<div class="bg-pure-white rounded-xl shadow-luxury-lg border border-border-subtle p-3 space-y-1">
${dd}
<div class="border-t border-border-subtle my-1"></div>
<a class="block px-3 py-2 rounded-lg text-xs font-semibold text-brand-gold-text hover:bg-brand-gold-light transition-colors" href="products.html">All Products →</a>
</div></div></div>`,
    ...NAV.slice(1).map(([l, h, k]) => link(l, h, k)),
  ].join('\n');
  const mobLink = (l, h, k) =>
    `<a class="${k === active ? 'text-brand-gold' : 'hover:text-brand-gold'} py-1 mobile-link" href="${h}">${l}</a>`;
  return `<header class="rf-header fixed top-3 left-0 w-full z-50 px-3 sm:px-5" data-purpose="main-navigation-header" id="site-header">
<div class="rf-bar h-16 md:h-[72px] flex items-center justify-between">
<a aria-label="ANDIVIDUM INC. - Home" class="flex items-center group" href="index.html">
<img alt="ANDIVIDUM INC. Luxury Aluminum Structures" class="h-11 md:h-12 w-auto object-contain" src="${LOGO}"/>
</a>
<nav aria-label="Primary Navigation" class="hidden lg:flex items-center space-x-7 text-sm font-medium text-ink">
${navDesktop}
</nav>
<div class="hidden md:flex items-center gap-5">
<a class="flex items-center gap-2 text-xs xl:text-sm font-semibold text-ink hover:text-brand-gold transition-colors" href="tel:${SITE.tel}"><span class="w-8 h-8 rounded-full bg-brand-gold-light flex items-center justify-center text-brand-gold">${PHONE_ICON}</span><span class="tracking-tight">${SITE.phone}</span></a>
<a class="rf-btn" href="request-a-quote.html"><span>Request a Quote</span>${ARROW}</a>
</div>
<button aria-expanded="false" aria-label="Toggle navigation menu" class="lg:hidden p-2 rounded-lg text-ink hover:bg-warm-bg focus:outline-none" id="mobile-menu-btn" type="button">
<svg class="w-6 h-6" fill="none" id="hamburger-icon" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
<svg class="w-6 h-6 hidden" fill="none" id="close-icon" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
</button>
</div>
<div class="hidden lg:hidden bg-pure-white border-b border-border-subtle px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto" id="mobile-menu">
<nav class="flex flex-col space-y-3 font-medium text-base">
${mobLink('Home', 'index.html', 'home')}
<a class="${productsActive ? 'text-brand-gold' : 'hover:text-brand-gold'} py-1 mobile-link" href="products.html">Products</a>
${mob}
${NAV.slice(1).map(([l, h, k]) => mobLink(l, h, k)).join('\n')}
</nav>
<div class="pt-4 border-t border-border-subtle flex flex-col gap-3">
<a class="flex items-center gap-2 text-sm font-semibold text-ink" href="tel:${SITE.tel}"><span class="w-8 h-8 rounded-full bg-brand-gold-light flex items-center justify-center text-brand-gold">${PHONE_ICON}</span>${SITE.phone}</a>
<a class="rf-btn justify-center w-full mobile-link" href="request-a-quote.html"><span>Request a Quote</span>${ARROW}</a>
</div>
</div>
</header>`;
}

function footer() {
  const li = (h, t) => `<li><a href="${h}">${t}</a></li>`;
  return `<footer class="rf-footer pt-16 pb-12" data-purpose="site-footer">
<div class="rf-container">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
<div class="lg:col-span-4 space-y-5">
<a aria-label="ANDIVIDUM INC. - Home" class="inline-block" href="index.html"><div class="bg-pure-white/95 p-2 rounded-lg inline-block"><img alt="ANDIVIDUM INC. Luxury Aluminum Structures" class="h-10 w-auto object-contain" src="${LOGO}"/></div></a>
<p class="text-white/70 text-sm leading-relaxed max-w-sm">Luxury aluminum and glass structures for outdoor living. Made to measure, planned with you from first consultation to final handover.</p>
</div>
<div class="lg:col-span-3 space-y-4">
<h4>Products</h4>
<ul class="space-y-2.5 text-sm text-white/75">
${PRODUCTS.map((p) => li(`products/${p.slug}.html`, p.name)).join('\n')}
${li('products.html', 'All Products')}
</ul>
</div>
<div class="lg:col-span-2 space-y-4">
<h4>Company</h4>
<ul class="space-y-2.5 text-sm text-white/75">
${li('about.html', 'About Us')}
${li('gallery.html', 'Project Gallery')}
${li('how-it-works.html', 'How It Works')}
${li('faq.html', 'FAQ')}
${li('contact.html', 'Contact')}
${li('request-a-quote.html', 'Request a Quote')}
</ul>
</div>
<div class="lg:col-span-3 space-y-4">
<h4>Get in Touch</h4>
<p class="text-sm text-white/75"><a href="tel:${SITE.tel}"><strong class="text-white font-semibold">${SITE.phone}</strong></a><br/><a href="mailto:${SITE.email}">${SITE.email}</a></p>
<p class="text-sm text-white/75">${SITE.street}<br/>${SITE.city}, ${SITE.region} ${SITE.postal}</p>
<p class="text-sm text-white/75">Mon – Fri: 8:30 AM – 6:00 PM<br/>Sat: By appointment</p>
<div class="pt-1">${rfBtn('request-a-quote.html', 'Schedule Consultation')}</div>
</div>
</div>
<div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
<p>© 2026 ANDIVIDUM INC. All rights reserved.</p>
<div class="flex items-center gap-6">
<a href="privacy.html">Privacy Policy</a>
<a href="terms.html">Terms of Service</a>
<a href="contact.html">Contact</a>
<button type="button" class="ck-link" data-cookie-settings>Cookie settings</button>
</div>
</div>
</div>
</footer>`;
}

const LD = JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: SITE.name,
    description: 'Luxury aluminum and glass structures for outdoor living: sliding glass systems, winter garden glazing, glass walls and aluminum windows.',
    url: SITE.url,
    telephone: SITE.tel,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.street,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.postal,
      addressCountry: 'CA',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '18:00' },
    ],
  },
  null,
  1
);

// ---------- layout helpers ----------
const OG_IMAGE = `${SITE.url}/img/og-image.png`;
const SOCIAL = `<meta property="og:image" content="${OG_IMAGE}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="ANDIVIDUM INC. Luxury Aluminum Structures"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:image" content="${OG_IMAGE}"/>`;
const ICONS = (b) => `<link rel="icon" href="${b}favicon.ico" sizes="any"/>
<link rel="icon" type="image/png" sizes="32x32" href="${b}favicon-32.png"/>
<link rel="icon" type="image/png" sizes="16x16" href="${b}favicon-16.png"/>
<link rel="apple-touch-icon" href="${b}apple-touch-icon.png"/>
<meta name="theme-color" content="#121417"/>`;

function head({ title, desc, file, depth = 0, noindex = false }) {
  const base = depth ? '../' : '';
  return `<!DOCTYPE html>
<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${title}</title>
<meta content="${desc}" name="description"/>
${noindex ? '<meta name="robots" content="noindex"/>' : ''}
<link rel="canonical" href="${SITE.url}/${file}"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="ANDIVIDUM INC."/>
<meta property="og:title" content="${title}"/>
<meta property="og:description" content="${desc}"/>
<meta property="og:url" content="${SITE.url}/${file}"/>
${SOCIAL}
${ICONS(base)}
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&amp;family=Plus+Jakarta+Sans:wght@300;400;500;600;700&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="${base}css/styles.css" rel="stylesheet"/>
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700&amp;display=swap" rel="stylesheet"/>
<link href="${base}css/site.css" rel="stylesheet"/>
<link href="${base}css/tailwind.css" rel="stylesheet"/>
<script>document.documentElement.classList.add("js")</script>
</head>`;
}

function pageHero({ eyebrow, title, intro, img = 'hero-summer.webp', crumbs = [], actions = '' }) {
  const trail = crumbs.length
    ? `<nav aria-label="Breadcrumb" class="rf-crumbs">${crumbs
        .map(([l, h], i) => `${i ? '<span aria-hidden="true">/</span>' : ''}${h ? `<a href="${h}">${l}</a>` : `<span aria-current="page">${l}</span>`}`)
        .join('')}</nav>`
    : '';
  return `<section class="rf-phero">
<img alt="" src="${img}"/>
<div class="rf-container">
${trail}
<span class="rf-hero-pill">${eyebrow}</span>
<h1>${title}</h1>
${intro ? `<p class="lead">${intro}</p>` : ''}${actions ? `\n<div class="rf-hero-actions">${actions}</div>` : ''}
</div></section>`;
}

const ctaBand = (title = 'Planning an outdoor room?', text = 'Tell us about your project. We will come back to you with the next steps for a made-to-measure quotation.') =>
  `<section class="rf-gap pt-0 bg-white"><div class="rf-container"><div class="rf-cta" data-reveal="scale">
<span class="rf-sub on-dark">Start your project</span>
<h2>${title}</h2>
<p class="t">${text}</p>
<div class="acts">${rfBtn('request-a-quote.html', 'Request a Quote')}${rfBtn(`tel:${SITE.tel}`, `Call ${SITE.phone}`, 'ghost')}</div>
</div></div></section>`;

const CHEV = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"></path></svg>';
const faqItem = (q, a) => `<div class="rf-faq-item">
<button aria-expanded="false" class="faq-toggle" type="button"><span>${q}</span><span class="faq-icon transition-transform duration-300">${CHEV}</span></button>
<div class="faq-content max-h-0 overflow-hidden transition-all duration-300 ease-in-out px-6"><p>${a}</p></div></div>`;

const faqBlock = (items) => `<div class="rf-faq">${items.map(([q, a]) => faqItem(q, a)).join('\n')}</div>`;

const faqSchema = (items) =>
  `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  })}</script>`;

const tick = '<span class="rf-tick"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></path></svg></span>';

const SCRIPTS = (depth = 0, extra = []) => {
  const b = depth ? '../' : '';
  return ['mobile-menu', 'header-shadow', 'faq', ...extra, 'site', 'cookie-banner'].map((s) => `<script src="${b}js/${s}.js"></script>`).join('\n');
};

// Pages in the sub-folder need rewritten relative links.
function relocate(html, depth) {
  if (!depth) return html;
  return html.replace(/(href|src)="(?!https?:|tel:|mailto:|#|\.\.\/|\/\/)([^"]+)"/g, '$1="../$2"');
}

const BASE_404 = '<script>(function(){var p=location.pathname;if(location.protocol==="file:")return;document.write(\'<base href="\'+(/\\/404\\.html$/.test(p)?p.replace(/404\\.html$/,""):"/")+\'">\');})()</script>';

function page({ file, active, title, desc, body, depth = 0, scripts = [], extraHead = '', noindex = false, absolute = false }) {
  const html = `${head({ title, desc, file, depth, noindex })}
<body class="rf text-ink font-sans-clean antialiased selection:bg-brand-gold selection:text-white">
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-brand-gold focus:text-button-text-on-gold focus:px-4 focus:py-2 focus:rounded-full">Skip to content</a>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${extraHead}
${SCRIPTS(depth, scripts)}
</body></html>
`;
  if (absolute) {
    // 404 can be served from any URL depth: a tiny script sets <base> (site root, or the file's folder when opened directly).
    write(file, html.replace('<meta charset="utf-8"/>', '<meta charset="utf-8"/>\n' + BASE_404));
  } else if (depth) {
    write(file, relocate(html, depth).replace(/\.\.\/\.\.\//g, '../'));
  } else {
    write(file, html);
  }
}

// ---------- pages ----------
function productCard(p) {
  return `<article class="rf-pcard">
<a class="rf-pcard-img" href="products/${p.slug}.html" tabindex="-1" aria-hidden="true"><img alt="" loading="lazy" src="${p.img}"/><span class="rf-pcard-tag">${p.eyebrow}</span></a>
<div class="rf-pcard-body">
<div><h3><a href="products/${p.slug}.html">${p.name}</a></h3><p>${p.short}</p></div>
${rfBtn(`products/${p.slug}.html`, `Explore ${p.name}`, 'dark self-start')}
</div></article>`;
}

// Products index
page({
  file: 'products.html',
  active: 'products',
  title: 'Products | Aluminum & Glass Systems | ANDIVIDUM INC.',
  desc: 'Luxury aluminum systems for terraces, winter gardens and outdoor rooms: sliding glass systems, winter garden glazing, glass wall systems and aluminum windows.',
  body: `${pageHero({
    eyebrow: 'Our products',
    title: 'Aluminum &amp; glass systems for outdoor living',
    intro: 'Four product families, all made to measure. Choose a system to explore, or tell us about your project and we will recommend the right combination.',
    crumbs: [['Home', 'index.html'], ['Products', null]],
  })}
${sec(`<div class="rf-grid c2">${PRODUCTS.map((p) => productCard(p)).join('\n')}</div>`, 'rf-gap bg-white')}
${sec(`<div class="rf-grid c3">${[
  ['Made to measure', 'Every system is planned around your property, not picked from a fixed kit.'],
  ['One point of contact', 'From first consultation to handover, you deal with one team.'],
  ['Choice of finishes', 'Standard RAL colours plus custom colours on request.'],
]
  .map(([t, d], i) => `<div class="rf-card"><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`)
  .join('')}</div>`)}
${ctaBand('Not sure which system fits?', 'Describe your terrace or garden and we will suggest the best option for your space.')}`,
});

// Product pages
const RAL = [
  ['RAL 7016', 'Anthracite grey', '#383E42'],
  ['RAL 9006', 'White aluminum', '#A5A5A5'],
  ['RAL 9007', 'Grey aluminum', '#8F8F8F'],
  ['RAL 9010', 'Pure white', '#F4F4EE'],
];

for (const p of PRODUCTS) {
  const rel = p.related.map((s) => bySlug[s]);
  page({
    file: `products/${p.slug}.html`,
    depth: 1,
    active: 'products',
    title: p.title,
    desc: p.desc,
    scripts: [],
    extraHead: faqSchema(p.faqs),
    body: `${pageHero({
      eyebrow: p.eyebrow,
      title: p.name,
      intro: p.short,
      img: p.img,
      crumbs: [['Home', 'index.html'], ['Products', 'products.html'], [p.name, null]],
    })}
<section class="rf-gap bg-white"><div class="rf-container grid lg:grid-cols-12 gap-12">
<div class="lg:col-span-8">
<span class="rf-sub" data-reveal>About this system</span>
<h2 class="rf-h2 mt-4 mb-6" data-split>${p.name}</h2>
<div class="space-y-5">${p.intro.map((t) => `<p class="rf-lead">${t}</p>`).join('\n')}</div>
</div>
<aside class="lg:col-span-4"><div class="lg:sticky lg:top-28 rf-aside">
<span class="rf-sub on-dark">Interested?</span>
<h3>Get a made-to-measure quote</h3>
<p>Tell us about your project in three short steps.</p>
${rfBtn(`request-a-quote.html?product=${encodeURIComponent(p.quote)}`, 'Request a Quote')}
<a class="mt-4 block text-sm text-white/80 hover:text-brand-gold" href="tel:${SITE.tel}">or call ${SITE.phone}</a>
</div></aside>
</div></section>
${sec(`${rfHead('Best for', 'Where it works best')}
<div class="rf-grid c4">${p.bestFor.map(([t, d], i) => `<div class="rf-card"><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`)}
${sec(`${rfHead('Features &amp; benefits', `Why choose ${p.name}`)}
<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
${p.features.map(([t, d]) => `<div class="flex items-start gap-3">${tick}<div><h3 class="text-lg">${t}</h3><p class="text-sm text-muted leading-relaxed mt-1">${d}</p></div></div>`).join('\n')}
</div>`)}
<section class="rf-dark rf-gap"><div class="rf-container grid lg:grid-cols-2 gap-12">
<div><span class="rf-sub on-dark" data-reveal>Options</span>
<h2 class="rf-h2 mt-4 mb-6" data-split>Options &amp; finishes</h2>
<div class="flex flex-wrap gap-2">${p.options.map((o) => `<span class="rf-pill">${o}</span>`).join('')}</div>
<p class="text-sm text-[#a6aab1] mt-6 max-w-md">Available options are confirmed for your project during the consultation.</p></div>
<div><h3 class="text-2xl mb-5">Standard colours</h3>
<div class="grid grid-cols-2 gap-4">${RAL.map(([c, n, hex]) => `<div class="flex items-center gap-3"><span class="w-12 h-12 rounded-full border border-white/25 shrink-0" style="background:${hex}" role="img" aria-label="${n}"></span><div><p class="text-sm font-semibold">${c}</p><p class="text-xs text-[#a6aab1]">${n}</p></div></div>`).join('')}</div>
<p class="text-sm text-[#a6aab1] mt-5">Other RAL colours available on request.</p></div>
</div></section>
<section class="rf-gap bg-white"><div class="rf-container"><div class="max-w-[900px] mx-auto">
${rfHead('Questions', `${p.name}: common questions`)}
${faqBlock(p.faqs)}
</div></div></section>
${sec(`${rfHead('Keep exploring', 'Related products')}<div class="rf-grid c2">${rel.map((r) => productCard(r)).join('\n')}</div>`)}
${ctaBand(`Ready to plan your ${p.name.toLowerCase()}?`)}`,
  });
}

// Gallery: reuse the gallery section from the home page
const gallerySection = (indexSrc.match(/<!-- BEGIN: ProjectGallery[\s\S]*?<!-- END: ProjectGallery -->/) || [''])[0]
  .replace(/<!-- GALLERY-TITLE -->[\s\S]*?<!-- \/GALLERY-TITLE -->/, '')
  .replace(/<!-- GALLERY-MORE -->[\s\S]*?<!-- \/GALLERY-MORE -->/, '')
  .replace('rf-gap pt-0 bg-white', 'rf-gap bg-white');
page({
  file: 'gallery.html',
  active: 'gallery',
  title: 'Project Gallery | ANDIVIDUM INC.',
  desc: 'Browse aluminum and glass projects: sliding glass terraces, winter gardens and glass wall systems. Filter by product and open any image to view it larger.',
  scripts: ['gallery', 'lightbox'],
  body: `${pageHero({
    eyebrow: 'Project gallery',
    title: 'Outdoor rooms, finished',
    intro: 'A look at sliding glass terraces, winter gardens and glass walls. Select an image to view it larger.',
    crumbs: [['Home', 'index.html'], ['Gallery', null]],
  })}
${gallerySection}
${ctaBand('Want a result like this?')}`,
});

// About
page({
  file: 'about.html',
  active: 'about',
  title: 'About ANDIVIDUM INC. | Luxury Aluminum Structures',
  desc: 'ANDIVIDUM INC. designs and supplies luxury aluminum and glass structures for outdoor living. Learn who we are and how we work.',
  body: `${pageHero({
    eyebrow: 'About us',
    title: 'Luxury aluminum structures, planned with care',
    intro: 'ANDIVIDUM INC. helps homeowners turn terraces and gardens into comfortable, light-filled outdoor rooms.',
    crumbs: [['Home', 'index.html'], ['About', null]],
  })}
<section class="rf-gap bg-white"><div class="rf-container grid lg:grid-cols-12 gap-12 items-start">
<div class="lg:col-span-7">
<span class="rf-sub" data-reveal>Who we are</span>
<h2 class="rf-h2 mt-4 mb-6" data-split>A company built around outdoor living</h2>
<div class="space-y-5">
<p class="rf-lead"><strong class="text-ink font-semibold">ANDIVIDUM INC.</strong> is a company focused on luxury aluminum structures for outdoor spaces. We specialise in sliding glass systems, winter garden glazing, glass wall systems and aluminum windows.</p>
<p class="rf-lead">We believe an outdoor room should feel like part of the home. That means slim profiles, clear glass, careful detailing and a finish that matches your architecture.</p>
<p class="rf-lead">Our office is in Mississauga, Ontario. You are welcome to contact us to arrange a consultation about your project.</p>
</div>
</div>
<div class="lg:col-span-5"><div class="rf-card">
<h3 class="mb-5">At a glance</h3>
<dl class="divide-y divide-[#e0e0e0] text-sm">
<div class="flex justify-between py-3"><dt class="text-muted">Company</dt><dd class="font-semibold">ANDIVIDUM INC.</dd></div>
<div class="flex justify-between py-3"><dt class="text-muted">Focus</dt><dd class="font-semibold text-right">Aluminum &amp; glass</dd></div>
<div class="flex justify-between py-3"><dt class="text-muted">Office</dt><dd class="font-semibold text-right">${SITE.city}, ${SITE.region}</dd></div>
<div class="flex justify-between py-3"><dt class="text-muted">Approach</dt><dd class="font-semibold text-right">Made to measure</dd></div>
</dl></div></div>
</div></section>
${sec(`${rfHead('What we value', 'How we approach every project')}
<div class="rf-grid c3">${[
  ['Precision', 'Accurate measurement and careful planning so the result fits the way it should.'],
  ['Clarity', 'Clear communication about options, timing and next steps at every stage.'],
  ['Quality', 'Durable aluminum, good glass and finishes that look right for years.'],
]
  .map(([t, d], i) => `<div class="rf-card"><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`)
  .join('')}</div>`)}
${sec(`${rfHead('Our systems', 'Explore what we offer')}
<div class="flex flex-wrap gap-3">${PRODUCTS.map((p) => `<a class="rf-pill" href="products/${p.slug}.html">${p.name}</a>`).join('')}</div>`)}
${ctaBand()}`,
});

// How it works
const STEPS = [
  ['Enquiry', 'Send us your request online or call us. Tell us what you are planning and where.'],
  ['Consultation & measurement', 'We discuss your ideas, review the site and take the measurements needed to specify your system.'],
  ['Made-to-measure quotation', 'You receive a clear quotation for a system planned around your property, with options and finishes.'],
  ['Production & installation', 'Once confirmed, your system is produced and installed, and we walk you through it at handover.'],
];
page({
  file: 'how-it-works.html',
  active: 'how',
  title: 'How a Project Works | ANDIVIDUM INC.',
  desc: 'From first enquiry to installation: how an ANDIVIDUM aluminum and glass project works, step by step.',
  body: `${pageHero({
    eyebrow: 'How it works',
    title: 'From first enquiry to finished outdoor room',
    intro: 'A simple, transparent process in four steps.',
    crumbs: [['Home', 'index.html'], ['How It Works', null]],
  })}
<section class="rf-gap bg-white"><div class="rf-container"><div class="max-w-[1000px] mx-auto">
<div class="rf-steps">
${STEPS.map(([t, d], i) => `<div class="rf-step"><span class="n">${i + 1}</span><div><h2>${t}</h2><p>${d}</p></div></div>`).join('\n')}
</div></div></div></section>
<section class="rf-gap pt-0 bg-white"><div class="rf-container"><div class="max-w-[900px] mx-auto">
${rfHead('Questions', 'Common questions')}
${faqBlock([
  ['Do I need to visit your office?', 'Not necessarily. You can start with an online enquiry or a phone call. Visits to our office are by appointment.'],
  ['How do I get a quote?', 'Use our three-step Request a Quote form. It takes a couple of minutes and we will follow up with you.'],
])}
</div></div></section>
${ctaBand('Ready for step one?')}`,
});

// FAQ
const FAQS = [
  ['How do I request a quote?', 'Use the Request a Quote page. Choose your product, share rough dimensions and your location, and leave your contact details. We will follow up to discuss next steps.'],
  ['What is the difference between sliding glass systems and a winter garden?', 'Sliding glass systems create flexible glazed walls for terraces and patios. A winter garden is a full glazed room that adds roof glazing and enclosure. The two can be combined.'],
  ['Are your systems made to measure?', 'Yes. Each project is specified around your opening or terrace, so panel layout, colours and options are planned for your property.'],
  ['Which colours are available?', 'Standard colours include RAL 7016 anthracite grey, RAL 9006 white aluminum, RAL 9007 grey aluminum and RAL 9010 pure white. Other RAL colours are available on request.'],
  ['Do I need a permit?', 'It depends on your municipality and the type and size of the structure. We will help you understand what applies to your project.'],
  ['Where is your office?', `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}. Please contact us first to arrange an appointment.`],
];
page({
  file: 'faq.html',
  active: 'faq',
  title: 'FAQ | ANDIVIDUM INC.',
  desc: 'Answers to common questions about aluminum and glass outdoor systems, quotes, colours and consultations.',
  extraHead: faqSchema(FAQS),
  body: `${pageHero({ eyebrow: 'FAQ', title: 'Frequently asked questions', intro: 'Quick answers about our products and process.', crumbs: [['Home', 'index.html'], ['FAQ', null]] })}
<section class="rf-gap bg-white"><div class="rf-container"><div class="max-w-[900px] mx-auto">${faqBlock(FAQS)}</div></div></section>
${ctaBand('Still have a question?', 'Send us a message or call and we will be glad to help.')}`,
});

// Request a quote: reuse wizard from home page
let wizard = (indexSrc.match(/<!-- BEGIN: Interactive 3-Step Quote Assistant[\s\S]*?<!-- END: Interactive 3-Step Quote Assistant -->/) || [''])[0];
wizard = wizard.replace(/<h2( class="rf-h2"[^>]*id="wizard-title">[\s\S]*?)<\/h2>/, '<h1$1</h1>');
page({
  file: 'request-a-quote.html',
  active: 'quote',
  title: 'Request a Quote | ANDIVIDUM INC.',
  desc: 'Request a made-to-measure quote for sliding glass systems, winter garden glazing, glass walls or aluminum windows in three simple steps.',
  scripts: ['quote-wizard', 'forms'],
  body: `<div class="pt-28 md:pt-32"></div>
${wizard}
${sec(`<div class="rf-grid c3">${[
  ['1. We review', 'Our team reviews your project details.'],
  ['2. We consult', 'We contact you to discuss your plans and measurements.'],
  ['3. You receive a quotation', 'A made-to-measure proposal for your property.'],
].map(([t, d]) => `<div class="rf-card"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`)}`,
});

// Contact
const mapQuery = encodeURIComponent(`${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}`);
const fullAddress = `${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}, Canada`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&amp;destination=${mapQuery}`;
const ctIc = (d) => `<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC = {
  phone: '<path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>',
  mail: '<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
  pin: '<path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>',
  arrow: '<path d="M7 17L17 7M9 7h8v8"/>',
  upload: '<path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12M7 9l5-5 5 5"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>',
  check: '<path d="M5 13l4 4L19 7"/>',
  x: '<path d="M6 18L18 6M6 6l12 12"/>',
};
const ctMethod = ({ href, icon, label, value, meta, extra = '', ext = false, d = 0 }) =>
  `<a class="ct-method" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''} data-reveal style="--d:${d}s">
<span class="ct-method-ic">${ctIc(IC[icon])}</span>
<span class="ct-method-go" aria-hidden="true">${ctIc(IC.arrow)}</span>
<span class="ct-method-label">${label}</span>
<span class="ct-method-value">${value}</span>
<span class="ct-method-meta">${meta}</span>${extra}${ext ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}
</a>`;
const ctField = ({ id, name, label, type = 'text', required = false, auto = '', opt = '', ph = '', err = '' }) =>
  `<div class="ct-field"><label class="ct-label" for="${id}">${label}${required ? ' <span class="ct-req" aria-hidden="true">*</span>' : opt ? ` <span class="opt">${opt}</span>` : ''}</label><input class="ct-input" id="${id}" name="${name}" type="${type}"${required ? ' required' : ''}${auto ? ` autocomplete="${auto}"` : ''}${ph ? ` placeholder="${ph}"` : ''}${err ? ` data-err="${err}"` : ''} aria-describedby="${id}-err"/><p class="ct-err" id="${id}-err" hidden></p></div>`;
const topics = ['General question', 'Product information', 'Existing project', 'Studio visit'];
page({
  file: 'contact.html',
  active: 'contact',
  title: 'Contact ANDIVIDUM INC. | Mississauga, Ontario',
  desc: `Contact ANDIVIDUM INC. at ${SITE.street}, ${SITE.city}. Call ${SITE.phone} or send a message to discuss your aluminum and glass project.`,
  scripts: ['forms', 'contact'],
  extraHead: `<script type="application/ld+json">${LD}</script>`,
  body: `${pageHero({
    eyebrow: 'Contact',
    title: 'Let’s talk about your project',
    intro: 'A question about a product, an existing project or a visit to our studio? Call, email or send a message, whichever suits you best.',
    crumbs: [['Home', 'index.html'], ['Contact', null]],
    actions: `${rfBtn(`tel:${SITE.tel}`, `Call ${SITE.phone}`)}${rfBtn('#contact-form', 'Send a message', 'light')}`,
  })}
<section class="rf-gap bg-white"><div class="rf-container">
<h2 class="sr-only">Ways to reach us</h2>
<div class="ct-methods">
${ctMethod({ href: `tel:${SITE.tel}`, icon: 'phone', label: 'Call us', value: SITE.phone, meta: 'Mon – Fri, 8:30 AM – 6:00 PM', extra: '\n<span class="ct-status" data-open-status hidden></span>' })}
${ctMethod({ href: `mailto:${SITE.email}`, icon: 'mail', label: 'Email us', value: SITE.email, meta: 'Questions, photos or plans, any time', d: 0.1 })}
${ctMethod({ href: directionsUrl, icon: 'pin', label: 'Visit the studio', value: SITE.street, meta: `${SITE.city}, ${SITE.region} ${SITE.postal} · by appointment`, ext: true, d: 0.2 })}
</div></div></section>
<section class="rf-gap pt-0 bg-white" id="contact-form"><div class="rf-container grid lg:grid-cols-12 gap-12 items-start">
<div class="lg:col-span-7"><div class="ct-form-card">
<div class="ct-form-head"><span class="rf-sub">Send a message</span><h2 class="rf-h2" data-split>How can we help?</h2>
<p>Leave a few details and we will reply by email or phone. Fields marked <span class="ct-req">*</span> are required.</p></div>
<form data-simple-form data-success="contact-success" class="ct-form" novalidate>
<fieldset class="ct-field"><legend class="ct-label">What is it about?</legend><div class="ct-chips">
${topics.map((t, i) => `<label class="ct-chip"><input type="radio" name="topic" value="${t}"${i ? '' : ' checked'}/><span>${t}</span></label>`).join('')}
</div></fieldset>
<div class="ct-row">
${ctField({ id: 'c-name', name: 'name', label: 'Name', required: true, auto: 'name', err: 'Please enter your name.' })}
${ctField({ id: 'c-phone', name: 'phone', label: 'Phone', type: 'tel', auto: 'tel', opt: 'optional' })}
</div>
${ctField({ id: 'c-email', name: 'email', label: 'Email', type: 'email', required: true, auto: 'email', ph: 'name@example.com', err: 'Please enter your email address.' })}
<div class="ct-field"><label class="ct-label" for="c-msg">Message <span class="ct-req" aria-hidden="true">*</span></label><textarea class="ct-input" id="c-msg" name="message" rows="5" maxlength="2000" required data-err="Please tell us a little about your project." placeholder="For example: we have a 6 m wide terrace and would like to close it with sliding glass." aria-describedby="c-msg-err c-msg-count"></textarea>
<div class="ct-hint"><p class="ct-err" id="c-msg-err" hidden></p><span class="ct-count" id="c-msg-count" data-counter-for="c-msg" aria-live="polite">0 / 2000</span></div></div>
<div class="ct-field"><label class="ct-label" for="c-file">Photos or plans <span class="opt">optional</span></label>
<div class="ct-drop" data-drop><input id="c-file" name="file" type="file" accept="image/*,.pdf" data-max-mb="10" aria-describedby="c-file-hint c-file-err"/>
<span class="ct-drop-ic">${ctIc(IC.upload)}</span>
<span class="ct-drop-body"><span class="ct-drop-t" data-drop-title>Drop a file here or <u>browse</u></span><span class="ct-drop-s" id="c-file-hint" data-drop-sub>JPG, PNG or PDF, up to 10 MB</span></span>
<button class="ct-drop-clear" type="button" data-drop-clear hidden aria-label="Remove file">${ctIc(IC.x)}</button></div>
<p class="ct-err" id="c-file-err" hidden></p></div>
<div class="hidden" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"/></label></div>
<div class="ct-field"><div class="ct-consent"><input id="c-consent" name="consent" required type="checkbox" data-err="Please confirm so we can reply to your enquiry." aria-describedby="c-consent-err"/><label for="c-consent">I agree that ANDIVIDUM INC. may use my details to respond to this enquiry. See the <a href="privacy.html">Privacy Policy</a>. <span class="ct-req" aria-hidden="true">*</span></label></div>
<p class="ct-err" id="c-consent-err" hidden></p></div>
<div class="ct-actions"><button class="rf-btn dark" type="submit"><span>Send message</span>${ARROW}</button>
<p>Need a price? <a href="request-a-quote.html">Use the 3-step quote form</a></p></div>
</form>
<div class="hidden ct-success" id="contact-success" tabindex="-1" role="status">
<span class="ct-success-ic">${ctIc(IC.check)}</span>
<h3>Thank you, your message is on its way</h3>
<p>We have received your message and will get back to you by email or phone. If it is urgent, call us at <a href="tel:${SITE.tel}">${SITE.phone}</a>.</p>
<div class="acts">${rfBtn('index.html', 'Back to home', 'dark')}<button class="ct-copy" type="button" data-reset-form>Send another message</button></div>
</div>
</div></div>
<aside class="lg:col-span-5 ct-aside" aria-label="More ways to get started">
<div class="rf-aside"><span class="rf-sub on-dark">Planning a project?</span>
<h3>Get a made-to-measure quote</h3>
<p>Choose your product, share rough dimensions and your location. It takes about two minutes.</p>
${rfBtn('request-a-quote.html', 'Request a Quote')}</div>
<div class="ct-panel"><h3>What happens next</h3>
<ol class="ct-steps">
<li><div><b>We read your message</b><span>Our team reviews your question and any photos or plans.</span></div></li>
<li><div><b>We get back to you</b><span>By email or phone, whichever you prefer.</span></div></li>
<li><div><b>We plan the next step</b><span>If your project needs it, we arrange a consultation.</span></div></li>
</ol></div>
<div class="ct-panel"><h3>Opening hours</h3>
<span class="ct-status" data-open-status hidden></span>
<dl class="ct-hours" data-hours>
<div data-days="1,2,3,4,5"><dt>Monday – Friday</dt><dd>8:30 AM – 6:00 PM</dd></div>
<div data-days="6"><dt>Saturday</dt><dd>By appointment</dd></div>
<div data-days="0"><dt>Sunday</dt><dd>Closed</dd></div>
</dl></div>
</aside>
</div></section>
<section class="rf-gap pt-0 bg-white"><div class="rf-container"><div class="ct-map" data-reveal>
<div class="ct-map-card"><span class="rf-sub">Our studio</span>
<h2>Design Studio &amp; Head Office</h2>
<address>${SITE.street}<br/>${SITE.city}, ${SITE.region} ${SITE.postal}, Canada</address>
<p class="meta">Visits are by appointment. Please call or send a message first.</p>
<div class="acts"><a class="rf-btn dark" href="${directionsUrl}" target="_blank" rel="noopener"><span>Get directions</span><span class="sr-only"> (opens in a new tab)</span>${ARROW}</a>
<button class="ct-copy" type="button" data-copy="${fullAddress}">${ctIc(IC.copy)}<span data-copy-label>Copy address</span></button></div></div>
<iframe title="Map showing the ANDIVIDUM INC. office" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${mapQuery}&output=embed"></iframe>
</div></div></section>`,
});

// Legal
const legal = (file, active, title, h1, sections) =>
  page({
    file,
    active,
    title: `${title} | ANDIVIDUM INC.`,
    desc: `${title} for the ANDIVIDUM INC. website.`,
    body: `${pageHero({ eyebrow: 'Legal', title: h1, intro: 'Last updated: November 30, 2026', crumbs: [['Home', 'index.html'], [title, null]] })}
<section class="rf-gap bg-white"><div class="rf-container"><div class="max-w-[820px] mx-auto space-y-10 rf-legal">
${sections.map(([t, p]) => `<div><h2>${t}</h2><p>${p}</p></div>`).join('\n')}
</div></div></section>`,
  });

legal('privacy.html', 'privacy', 'Privacy Policy', 'Privacy Policy', [
  ['Who we are', `This website is operated by ANDIVIDUM INC., ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postal}, Canada. Contact: ${SITE.email}.`],
  ['Information we collect', 'When you submit a quote request or contact form we collect the details you provide, such as your name, phone number, email address, project location, project details and any files you upload. We may also collect basic technical and usage information through cookies and analytics tools.'],
  ['How we use it', 'We use your information to respond to your enquiry, prepare quotations, communicate about your project and improve our website and services. We do not sell your personal information.'],
  ['Sharing', 'We may share information with service providers who help us operate the website, communicate with you or deliver your project, and where required by law.'],
  ['Cookies and analytics', 'We may use cookies and analytics tools to understand how the website is used. You can control cookies through your browser settings.'],
  ['Your rights', `You may ask to access, correct or delete your personal information by contacting us at ${SITE.email}.`],
]);
legal('terms.html', 'terms', 'Terms of Service', 'Terms of Service', [
  ['Use of this website', 'By using this website you agree to these terms. The content is provided for general information about ANDIVIDUM INC. and its products.'],
  ['Quotes and information', 'Information on this website, including product descriptions and images, is indicative. A binding offer is made only in a written quotation issued by ANDIVIDUM INC.'],
  ['Intellectual property', 'The content, logo and design of this website belong to ANDIVIDUM INC. or its licensors and may not be copied without permission.'],
  ['Limitation of liability', 'We make reasonable efforts to keep the website accurate and available, but provide it as is, without warranties of any kind, to the extent permitted by law.'],
  ['Contact', `Questions about these terms can be sent to ${SITE.email}.`],
]);

// 404 page (root-absolute links, not indexed)
page({
  file: '404.html',
  active: 'none',
  absolute: true,
  noindex: true,
  title: 'Page not found | ANDIVIDUM INC.',
  desc: 'The page you are looking for could not be found.',
  body: `<section class="rf-hero nf-hero" data-purpose="not-found-hero" id="hero">
<div class="rf-hero-bg">
<img alt="" class="absolute inset-0 w-full h-full object-cover object-center" src="hero-summer.webp"/>
<div class="rf-hero-shade"></div>
</div>
<div class="nf-ghost" aria-hidden="true">404</div>
<div class="rf-container rf-hero-inner">
<div class="rf-hero-text">
<span class="rf-hero-pill" data-reveal>Error 404</span>
<h1 data-split>This page <em>could not</em> be found</h1>
<p data-reveal style="--d:.25s">The link may be broken or the page may have moved. Head back to the home page, or tell us about your project and we will take it from there.</p>
<div class="rf-hero-actions" data-reveal style="--d:.4s">
${rfBtn('index.html', 'Back to home')}${rfBtn('request-a-quote.html', 'Request a Quote', 'light')}
</div>
</div>
<nav class="nf-card" aria-label="Helpful links" data-reveal style="--d:.5s">
<h2>Where to next?</h2>
<ul>
<li><a href="products.html"><span>Products</span>${ARROW}</a></li>
<li><a href="gallery.html"><span>Project Gallery</span>${ARROW}</a></li>
<li><a href="about.html"><span>About</span>${ARROW}</a></li>
<li><a href="how-it-works.html"><span>How It Works</span>${ARROW}</a></li>
<li><a href="contact.html"><span>Contact</span>${ARROW}</a></li>
</ul>
</nav>
</div>
</section>`,
});

// ---------- sync index.html (header + footer only; the rest of the home page is hand-edited) ----------
let idx = indexSrc;
idx = idx.replace(/<header[\s\S]*?<\/header>/, () => header('home'));
idx = idx.replace(/<footer[\s\S]*?<\/footer>/, () => footer());
write('index.html', idx);

// robots + sitemap
const urls = ['', 'products.html', ...PRODUCTS.map((p) => `products/${p.slug}.html`), 'gallery.html', 'about.html', 'how-it-works.html', 'faq.html', 'request-a-quote.html', 'contact.html', 'privacy.html', 'terms.html'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE.url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log('Built', urls.length, 'pages');
