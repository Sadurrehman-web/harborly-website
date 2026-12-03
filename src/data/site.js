// Central content + configuration for Harborly.
// Edit values here to update them across the whole site.

export const site = {
  name: 'Harborly',
  tagline: 'Digital products, built to endure.',
  description:
    'Harborly is an independent digital studio that designs and builds websites, storefronts and web applications for ambitious businesses worldwide.',
  email: 'hello@harborly.studio',
  // Update to the final production URL after the first Vercel deployment.
  url: 'https://harborly-website.vercel.app',
  locale: 'en',
  founded: 2024,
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
      'Clean front-end engineering that loads quickly, ranks well and is genuinely easy to maintain after launch.',
    body: [
      'We build with semantic HTML, modern CSS and lightweight JavaScript — no bloated frameworks for the sake of it. The result is a site that feels instant and behaves predictably.',
      'Accessibility and performance are treated as features from the first commit, not as a final checklist. You get code that a future developer will thank you for.',
    ],
    deliverables: ['Front-end build', 'Component system', 'CMS integration', 'Analytics & SEO setup'],
    goodFor: 'Marketing sites, content platforms, studios',
    icon: 'code',
  },
  {
    slug: 'ecommerce-development',
    index: '03',
    title: 'E-commerce Development',
    tagline: 'Storefronts made to sell, simply.',
    summary:
      'Online stores that feel effortless to browse and easy to trust — from product page to checkout.',
    body: [
      'Good commerce design removes friction. We design the journey from discovery to purchase so customers always know where they are and what happens next.',
      'We build storefronts that are quick, mobile-first and honest about stock, shipping and price — the details that quietly decide whether a sale happens.',
    ],
    deliverables: ['Storefront UX', 'Product & checkout flows', 'Payments setup', 'Merchandising & CMS'],
    goodFor: 'Retail brands, makers, direct-to-consumer',
    icon: 'cart',
  },
  {
    slug: 'custom-web-applications',
    index: '04',
    title: 'Custom Web Applications',
    tagline: 'Software with a clear point of view.',
    summary:
      'Purpose-built interfaces for tools, portals and dashboards — designed around the work your team actually does.',
    body: [
      'When an off-the-shelf product does not fit, we design and build the application you need. We start with the core jobs to be done and design outward.',
      'The outcome is software that feels calm under pressure: fast to use, clear about state, and shaped around real workflows rather than a feature list.',
    ],
    deliverables: ['Product design', 'Front-end application', 'API integration', 'Dashboards & reporting'],
    goodFor: 'Internal tools, SaaS, client portals',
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
    deliverables: ['Audit & content plan', 'New visual direction', 'Rebuild & migration', 'SEO continuity'],
    goodFor: 'Outdated sites, rebrands, growth stages',
    icon: 'refresh',
  },
  {
    slug: 'website-maintenance',
    index: '06',
    title: 'Website Maintenance',
    tagline: 'Ongoing care so the work keeps its edge.',
    summary:
      'Updates, monitoring and steady improvements that keep your site secure, current and quietly getting better.',
    body: [
      'A website is a living product. We keep dependencies current, watch performance and security, and fix small problems before they become expensive ones.',
      'Where there is room to improve, we propose it plainly — so the site keeps pace with your business instead of falling behind it.',
    ],
    deliverables: ['Updates & security', 'Performance monitoring', 'Content support', 'Continuous improvements'],
    goodFor: 'Any site that matters to the business',
    icon: 'shield',
  },
];

export const projects = [
  {
    name: 'Aperture',
    category: 'E-commerce',
    year: '2026',
    summary: 'A fashion storefront built for calm browsing and confident checkout.',
    image: '/images/work-aperture.svg',
    alt: 'Abstract composition of concentric arches in terracotta and sand',
    wide: true,
  },
  {
    name: 'Northline',
    category: 'SaaS',
    year: '2025',
    summary: 'A product marketing site that explains a complex platform in one scroll.',
    image: '/images/work-northline.svg',
    alt: 'Abstract diagonal grid with a rising line in ink and sage',
  },
  {
    name: 'Sable & Co.',
    category: 'Brand & web',
    year: '2025',
    summary: 'An editorial identity and website for a design-led studio.',
    image: '/images/work-sable.svg',
    alt: 'Typographic composition of interlocking letterforms in ink and bone',
  },
  {
    name: 'Meridian',
    category: 'Web application',
    year: '2026',
    summary: 'A dashboard that turns dense data into clear decisions.',
    image: '/images/work-meridian.svg',
    alt: 'Abstract dashboard tiles and a flowing wave in deep teal',
    wide: true,
  },
];

export const why = [
  {
    title: 'Senior work, start to finish',
    body: 'The people who design your project are the people who build it. No handoffs, no dilution — just accountable craft.',
  },
  {
    title: 'Direct collaboration',
    body: 'You talk to makers, not account managers. Decisions are quick, feedback is honest and nothing gets lost in translation.',
  },
  {
    title: 'Performance as a feature',
    body: 'Speed, accessibility and resilience are designed in from the beginning, so the site performs as well as it looks.',
  },
  {
    title: 'You own what we build',
    body: 'Clean, documented code and no lock-in. When we hand over, you are genuinely in control of your own product.',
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
    title: 'Launch & support',
    body: 'We ship carefully, check everything in the wild, and stay on hand for refinements and ongoing care once you are live.',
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
  { label: 'Clients', value: 'Working with teams worldwide' },
  { label: 'Engagements', value: 'Project-based & retained' },
];

export const faqs = [
  {
    q: 'How does a project usually start?',
    a: 'With a short conversation about your goals, timeline and budget. From there we scope the work clearly and propose a plan before anything begins.',
  },
  {
    q: 'Do you work with clients in other countries?',
    a: 'Yes. Harborly works remotely with businesses and founders worldwide, and we keep communication simple across time zones.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'A clear sense of what the site needs to achieve, any existing brand assets you have, and a point of contact who can make decisions.',
  },
  {
    q: 'Can you work with an existing website?',
    a: 'Often, yes. We can improve, extend or rebuild what you already have — whichever gives you the best outcome for the effort.',
  },
];
