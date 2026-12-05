// Central content + configuration for Harborly.
// Edit values here to update them across the whole site.

export const site = {
  name: 'Harborly',
  tagline: 'Digital experiences, built to make an impact.',
  description:
    'Harborly is an independent digital design and development studio crafting websites, storefronts and web applications for brands that want to stand out.',
  // Single source of truth for the studio inbox.
  // Leave `email` empty until a real inbox exists, and only set
  // `emailVerified: true` once it has been configured and tested.
  // While empty or unverified, the site shows no address and the contact
  // form simply opens the visitor's email app.
  email: '',
  emailVerified: false,
  // Canonical production URL used for SEO, structured data and the sitemap.
  url: 'https://harborly-website.vercel.app',
  locale: 'en',
};

export const nav = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'About', href: '/about/', key: 'about' },
  { label: 'Services', href: '/services/', key: 'services' },
  { label: 'Work', href: '/work/', key: 'work' },
  { label: 'Contact', href: '/contact/', key: 'contact' },
];

export const capabilities = [
  'Web design',
  'Front-end development',
  'E-commerce',
  'Web applications',
  'Redesign',
  'Maintenance',
  'Design systems',
  'Art direction',
];

export const services = [
  {
    slug: 'website-design',
    index: '01',
    title: 'Website Design',
    tagline: 'Considered, brand-led design for the web.',
    summary:
      'Design that gives your business a clear voice and an obvious next step — structured, accessible and made to be used.',
    body: [
      'We design websites around the way real people read, decide and move. That means clear hierarchy, confident typography and layouts that hold together on every screen.',
      'Every project begins with structure, not decoration. Wireframes settle the argument early, then art direction gives it character — so the finished site feels inevitable rather than assembled.',
    ],
    deliverables: ['Visual direction', 'UI & page design', 'Responsive system', 'Interactive prototype'],
    goodFor: 'New brands, relaunches, marketing sites',
    icon: 'layout',
  },
  {
    slug: 'website-development',
    index: '02',
    title: 'Website Development',
    tagline: 'Fast, accessible, standards-first builds.',
    summary:
      'Clean front-end engineering with performance and accessibility built in — and code that stays easy to maintain after launch.',
    body: [
      'We build with semantic HTML, modern CSS and lightweight JavaScript — no bloated frameworks for the sake of it. The aim is a site that feels instant and behaves predictably.',
      'Accessibility and performance are treated as features from the first commit, not as a final checklist. The code is structured so a future developer can pick it up without a rewrite.',
    ],
    deliverables: ['Front-end build', 'Component system', 'Content structure', 'Launch & handover'],
    goodFor: 'Marketing sites, content platforms, studios',
    icon: 'code',
  },
  {
    slug: 'ecommerce-development',
    index: '03',
    title: 'E-commerce Development',
    tagline: 'Storefronts built for clarity and trust.',
    summary:
      'Online stores that feel effortless to browse and easy to trust — from product page to checkout.',
    body: [
      'Good commerce design removes friction. We design the journey from discovery to purchase so customers can see where they are and what happens next.',
      'We build storefronts that are quick, mobile-first and honest about stock, shipping and price — the details that quietly shape a buying decision.',
    ],
    deliverables: ['Storefront design', 'Product & checkout flows', 'Product & content setup', 'Launch & handover'],
    goodFor: 'Retail brands, makers, direct-to-consumer',
    icon: 'cart',
  },
  {
    slug: 'custom-web-applications',
    index: '04',
    title: 'Custom Web Applications',
    tagline: 'Software with a clear point of view.',
    summary:
      'Purpose-built interfaces for tools, portals and dashboards — designed around the work your business actually does.',
    body: [
      'When an off-the-shelf product does not fit, we design and build the application you need. We start with the core jobs to be done and design outward.',
      'The aim is software that feels calm under pressure: fast to use, clear about state, and shaped around real workflows rather than a feature list.',
    ],
    deliverables: ['Product design', 'Front-end application', 'Workflow design', 'Dashboards & reporting'],
    goodFor: 'Internal tools, SaaS, customer portals',
    icon: 'app',
  },
  {
    slug: 'website-redesign',
    index: '05',
    title: 'Website Redesign',
    tagline: 'A sharper presence, without the guesswork.',
    summary:
      'A focused rebuild that keeps what works, fixes what does not, and gives your brand room to grow.',
    body: [
      'We audit what you have — what earns its place and what is holding you back — then rebuild with intent rather than fashion.',
      'Content is restructured, the design is modernised and the migration is handled carefully, so you gain momentum without losing what already works.',
    ],
    deliverables: ['Audit & content plan', 'New visual direction', 'Rebuild & migration', 'Redirect planning'],
    goodFor: 'Outdated sites, rebrands, growth stages',
    icon: 'refresh',
  },
  {
    slug: 'website-maintenance',
    index: '06',
    title: 'Website Maintenance',
    tagline: 'Ongoing care so the work keeps its edge.',
    summary:
      'Updates, checks and steady improvements that keep your site current, cared for and quietly getting better.',
    body: [
      'A website is a living product. We keep dependencies current, watch performance and security, and fix small problems before they become expensive ones.',
      'Where there is room to improve, we propose it plainly — so the site keeps pace with your business instead of falling behind it.',
    ],
    deliverables: ['Updates & security', 'Performance checks', 'Content updates', 'Improvement planning'],
    goodFor: 'Any site that matters to the business',
    icon: 'shield',
  },
];

// Self-initiated concept projects. These are not client commissions.
export const projects = [
  {
    slug: 'harbor-grand',
    name: 'Harbor Grand',
    industry: 'Luxury hotel',
    year: '2025',
    summary:
      'A luxury hotel website pairing serene photography with a calm, frictionless booking flow.',
    tags: ['Hospitality', 'Design & build', 'Booking flow'],
    accent: '#c9a24b',
    image: '/images/projects/hotel-hero.jpg',
    imageAlt: 'A warmly lit hotel suite with a neatly made bed',
    preview: '/images/previews/harbor-grand.jpg',
  },
  {
    slug: 'maison-mode',
    name: 'Maison Mode',
    industry: 'Fashion e-commerce',
    year: '2025',
    summary:
      'An editorial fashion storefront built around the collection — quiet, confident and easy to shop.',
    tags: ['E-commerce', 'Art direction', 'Front-end'],
    accent: '#e7c9d4',
    image: '/images/projects/fashion-hero.jpg',
    imageAlt: 'A monochrome menswear editorial portrait',
    preview: '/images/previews/maison-mode.jpg',
  },
  {
    slug: 'estate-and-co',
    name: 'Estate & Co.',
    industry: 'Real estate',
    year: '2025',
    summary:
      'A property platform that makes searching, comparing and shortlisting homes feel considered.',
    tags: ['Real estate', 'Search UX', 'Platform'],
    accent: '#6685ff',
    image: '/images/projects/estate-hero.jpg',
    imageAlt: 'A modern villa with a swimming pool at dusk',
    preview: '/images/previews/estate-and-co.jpg',
  },
  {
    slug: 'savor-house',
    name: 'Savor House',
    industry: 'Restaurant',
    year: '2025',
    summary:
      'A restaurant site where the menu, the mood and the reservation all do their part.',
    tags: ['Restaurant', 'Brand & web', 'Reservations'],
    accent: '#b4552d',
    image: '/images/projects/savor-hero.jpg',
    imageAlt: 'A candlelit restaurant table set for dinner',
    preview: '/images/previews/savor-house.jpg',
  },
];

export const why = [
  {
    title: 'Thoughtful design',
    body: 'Every layout earns its place. We design around real content and real goals, not decoration for its own sake.',
    icon: 'compass',
  },
  {
    title: 'Responsive development',
    body: 'Built to feel right on every screen — from a small phone to a widescreen — without awkward compromises.',
    icon: 'layers',
  },
  {
    title: 'Attention to detail',
    body: 'Spacing, rhythm, motion and the weight of a line. The small decisions are what separate considered work from assembled work.',
    icon: 'spark',
  },
  {
    title: 'Direct communication',
    body: 'You talk to the person doing the work. Decisions are quick, feedback is honest and nothing gets lost in translation.',
    icon: 'mail',
  },
  {
    title: 'Clean implementation',
    body: 'Semantic markup, tidy CSS and lean JavaScript — a codebase that stays a pleasure to work with after launch.',
    icon: 'code',
  },
  {
    title: 'User-focused experiences',
    body: 'Clarity over cleverness. If a visitor has to work to understand you, the design has not finished its job.',
    icon: 'heart',
  },
];

export const process = [
  {
    step: '01',
    title: 'Discovery',
    body: 'Understanding the project and its goals — the audience, the content, and what success actually looks like.',
  },
  {
    step: '02',
    title: 'Design',
    body: 'Planning and creating the visual experience: structure first, then art direction that gives the brand a distinct point of view.',
  },
  {
    step: '03',
    title: 'Development',
    body: 'Building the website and its functionality with clean, accessible, performance-minded code.',
  },
  {
    step: '04',
    title: 'Delivery',
    body: 'Testing, refinement and handover — checked across real devices and browsers before it goes live.',
  },
];

export const values = [
  {
    title: 'Clarity over cleverness',
    body: 'If a visitor has to work to understand you, the design has failed. We favour the obvious choice, made beautifully.',
  },
  {
    title: 'Craft in the details',
    body: 'Spacing, rhythm, motion, the weight of a line — the small decisions are what separate considered work from assembled work.',
  },
  {
    title: 'Candour, always',
    body: 'We will tell you when something will not work, and why. Honest advice early saves expensive corrections later.',
  },
  {
    title: 'Built to last',
    body: 'We design for the day after launch. Clean foundations mean your site can grow with your business instead of being replaced.',
  },
];

export const studioFacts = [
  { label: 'Studio', value: 'Independent & remote-first' },
  { label: 'Focus', value: 'Design & web engineering' },
  { label: 'Availability', value: 'Remote collaborations worldwide' },
  { label: 'Engagements', value: 'Project-based & transparent' },
];

export const faqs = [
  {
    q: 'How does a project usually start?',
    a: 'With a short conversation about your goals, timeline and budget. From there we scope the work clearly and propose a plan before anything begins.',
  },
  {
    q: 'Can you work with businesses in other countries?',
    a: 'Yes. Harborly is set up to collaborate remotely with businesses and founders worldwide, with clear communication across time zones.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'A clear sense of what the site needs to achieve, any existing brand assets you have, and a point of contact who can make decisions.',
  },
  {
    q: 'Can you work with an existing website?',
    a: 'Often, yes. We can improve, extend or rebuild what you already have — whichever gives you the best outcome for the effort.',
  },
  {
    q: 'Are the projects in the portfolio client work?',
    a: 'No. They are self-initiated concept projects, created to demonstrate the design and development approach. They are clearly labelled as concept work.',
  },
  {
    q: 'Is ongoing support included?',
    a: 'Not automatically. Maintenance and ongoing care are available as a separate arrangement, scoped around what the site actually needs.',
  },
];
