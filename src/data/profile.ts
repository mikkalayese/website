// Portfolio content that appears in more than one place.
// Text in [square brackets] shows on the site as a highlighted placeholder for Mikka to fill in.

/** Your booking page (Calendly, Cal.com…). Until it's set, "Book a call" opens LinkedIn. */
export const BOOKING_URL = '';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mikkalayese';
export const CALL_URL = BOOKING_URL || LINKEDIN_URL;

/**
 * Hero 3D scene from Spline. Either link works:
 * - the published page (my.spline.design/...), shown in an iframe, or
 * - the scene file from Export → Spline Viewer (prod.spline.design/.../scene.splinecode).
 * Leave empty to show the photo.
 */
export const SPLINE_URL = 'https://prod.spline.design/BHOOXRtMe-91oHDz/scene.splinecode';

export const NAME = 'Mikka Layese';
export const ROLE = 'Fractional GTM & Growth Lead';

/** Headline results, shown under the hero. */
export const proof = [
  { n: '60 days', l: "to beat the previous year's total performance", by: 'Jeff.app · Fintech', href: '/work/jeff-app' },
  { n: '7:1 → 20:1', l: 'client ROI, with the same team and budget', by: 'Universal Creative Solutions · Agency', href: '/work/universal-creative-solutions' },
  { n: '20+', l: 'qualified B2B leads in the first 30 days', by: 'Bitorix · Blockchain dev', href: '/work/bitorix' },
  { n: '30+', l: 'engineers hired for key client Paxful', by: 'Bitorix · Talent acquisition', href: '/work/bitorix' },
];

/** "At a glance": the facts a hiring manager scans for. */
export const glance = [
  { k: 'Role', v: 'GTM / Growth Lead · Marketing Lead' },
  { k: 'Experience', v: '7+ years in marketing, growth and GTM' },
  { k: 'Industries', v: 'AI & SaaS · Fintech · Blockchain · Agency' },
  { k: 'Markets', v: 'Philippines · [UK / Europe / global markets]' },
  { k: 'Based in', v: '[City, country] · remote-first' },
  { k: 'Time zones', v: '[e.g. CET, can overlap with UK and APAC]' },
  { k: 'Availability', v: '[From month year] · [X days a week]' },
  { k: 'Languages', v: 'English · [other languages]' },
];

/** "You're a strong fit if…" */
export const fit = [
  'You have a product and need a **go-to-market plan**: positioning, ideal customer, channels and launch.',
  'Marketing is **ad-hoc today** and you need someone to build the system: funnel, CRM, pipeline and reporting.',
  'You want **more growth without more headcount** or a bigger budget.',
  'You sell in **AI, SaaS, fintech or Web3**, B2B or B2C.',
  'You need one person who can **set the strategy and still do the work**.',
];

export const capabilities = [
  {
    t: 'GTM strategy & PMF',
    d: 'Working with founders on what to sell, to whom, and how to launch it.',
    items: ['Positioning & messaging', 'ICP & market research', 'Launch & GTM planning', 'Fundraising & pitch support'],
  },
  {
    t: 'Growth & acquisition',
    d: 'Multi-channel plans that find the channels that work, then scale them.',
    items: ['SEO, SEM & GEO', 'Paid acquisition', 'Social organic', 'B2B outbound & lead gen'],
  },
  {
    t: 'Content & brand',
    d: 'Content and brand that make people stop, understand and act.',
    items: ['Content marketing', 'Brand strategy', 'Pitch decks & web design', 'Short-form video'],
  },
  {
    t: 'Marketing ops & systems',
    d: 'The systems behind growth, so results keep coming after launch.',
    items: ['CRM & pipeline set-up', 'Marketing operations', 'Project management', 'Cross-functional leadership'],
  },
];

export const tools = ['Figma', 'Framer', 'Webflow', 'DaVinci Resolve', 'Affinity', '[CRM, e.g. HubSpot]', '[Analytics, e.g. GA4]', '[Ads platforms]'];

/** Ways to work together. */
export const engagements = [
  {
    t: 'Fractional GTM lead',
    tag: 'Ongoing',
    d: 'I lead your go-to-market and growth part-time: strategy, priorities and hands-on execution with your team.',
    items: ['[X] days a week', 'Founder-level partner on GTM & PMF', 'Owns the plan, the channels and the numbers'],
  },
  {
    t: 'GTM sprint',
    tag: 'Project',
    d: 'A focused project with a clear outcome, such as a launch plan, a new market or a lead-gen system.',
    items: ['[2–6] weeks', 'Positioning, ICP & channel plan', 'CRM / funnel built and handed over'],
  },
  {
    t: 'Full-time role',
    tag: 'Open to it',
    d: 'For the right team, I am open to a full-time GTM, growth or marketing lead role.',
    items: ['GTM / Growth / Marketing Lead', '[Remote or location preferences]', 'Startups & scale-ups'],
  },
];

export const process = [
  { t: 'Intro call', d: '30 minutes to understand your goals and check that I’m the right fit.' },
  { t: 'Diagnosis', d: 'I audit what you have and find what matters most and what we can skip.' },
  { t: 'Build', d: 'We set up the strategy and system, test it on real work and fix what breaks.' },
  { t: 'Hand-off', d: 'You keep a system your team can run, with or without me.' },
];

export const experience = [
  { co: 'AI Navi Ltd.', role: 'GTM Lead', when: 'Feb 2026 – Present', d: 'Partnering with the founders on fundraising, product-market fit and go-to-market across the core SaaS products.', href: '/work/ai-navi' },
  { co: 'Jeff.app', role: 'Marketing Project Manager', when: 'Feb 2025 – May 2025', d: 'Led the digital growth strategy for a new brand vertical in the Philippines, aligning research, content, performance marketing and local market needs.', href: '/work/jeff-app' },
  { co: 'Bitorix', role: 'Marketing & Recruiting Manager', when: 'Aug 2022 – Oct 2024', d: 'Built the B2B client acquisition engine and a talent pipeline from scratch; led brand strategy across channels.', href: '/work/bitorix' },
  { co: 'Universal Creative Solutions', role: 'Marketing Manager', when: 'Aug 2019 – Nov 2023', d: 'Ran cross-channel digital strategies for clients: paid media, SEO and CRM operations.', href: '/work/universal-creative-solutions' },
  { co: 'Leightons Opticians & Hearing Care', role: 'Assistant', when: 'Jul 2018 – Feb 2019', d: 'Client communications, scheduling and CRM in a busy retail healthcare setting.' },
];

/** Turns **bold** and [placeholder] markers into HTML. Text is escaped first. */
export function fmt(s: string): string {
  return s
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
}
