// Central content + configuration for Harborly.
// Edit values here to update them across the whole site.

export const site = {
  name: 'Harborly',
  tagline: 'Digital products, built to endure.',
  description:
    'Harborly is an independent digital development studio that designs and builds websites, storefronts and web applications for ambitious businesses worldwide.',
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
  { label: 'Contact', href: '/contact/', key: 'contact' },
];

export const capabilities = [
  'Web design',
  'Development',
  'E-commerce',
  'Web applications',
  'Redesign',
  'Maintenance',
  'Product strategy',
  'Design systems',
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
    deliverables: ['Art direction', 'UI & page design', 'Responsive system', 'Interactive prototype'],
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

export const projects = [
  {
    name: 'Aperture',
    category: 'E-commerce',
    year: '2026',
    label: 'Concept project',
    summary: 'A concept fashion storefront built for calm browsing and confident checkout.',
    image: '/images/work-aperture.svg',
    alt: 'Abstract composition of concentric arches in terracotta and sand',
    wide: true,
  },
  {
    name: 'Northline',
    category: 'SaaS',
    year: '2025',
    label: 'Concept project',
    summary: 'A concept product site that explains a complex analytics platform in one scroll.',
    image: '/images/work-northline.svg',
    alt: 'Abstract diagonal grid with a rising line in ink and sage',
  },
  {
    name: 'Sable & Co.',
    category: 'Brand & web',
    year: '2025',
    label: 'Concept project',
    summary: 'A concept editorial identity and website for a design-led studio.',
    image: '/images/work-sable.svg',
    alt: 'Typographic composition of interlocking letterforms in ink and bone',
  },
  {
    name: 'Meridian',
    category: 'Web application',
    year: '2026',
    label: 'Concept project',
    summary: 'A concept dashboard that turns dense data into clear decisions.',
    image: '/images/work-meridian.svg',
    alt: 'Abstract dashboard tiles and a flowing wave in deep teal',
    wide: true,
  },
];

export const why = [
  {
    title: 'Personal attention, start to finish',
    body: 'The person who designs your project is the person who builds it. No layers, no dilution — just accountable craft.',
  },
  {
    title: 'Direct collaboration',
    body: 'You talk to the person doing the work, not an intermediary. Decisions are quick, feedback is honest and nothing gets lost in translation.',
  },
  {
    title: 'Performance as a feature',
    body: 'Speed, accessibility and resilience are considered from the beginning, so the site is built to perform as well as it looks.',
  },
  {
    title: 'You own the work',
    body: 'Clean, documented code and no lock-in. When the project is handed over, you are in control of your own product.',
  },
];

export const process = [
  {
    step: '01',
    title: 'Discover',
    body: 'We ask the right questions — about your goals, your audience and what success actually looks like — and turn the answers into a clear brief.',
  },
  {
    step: '02',
    title: 'Direction',
    body: 'Structure first, then character. We settle the layout and content, then build a visual direction that gives the brand a distinct point of view.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'We engineer the site with clean, semantic code — responsive, accessible and fast — and test it properly across devices and browsers.',
  },
  {
    step: '04',
    title: 'Launch & handover',
    body: 'We ship carefully, check everything in the live environment, and hand over clean code and documentation. Ongoing care can be arranged separately.',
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
