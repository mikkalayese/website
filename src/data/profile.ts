// Portfolio content that appears in more than one place.
// Text in [square brackets] shows on the site as a highlighted placeholder for Mikka to fill in.

/** Your booking page. If it's ever left empty, "Book a call" opens LinkedIn instead. */
export const BOOKING_URL = 'https://calendar.app.google/w7debAY84frr1UwUA';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mikkalayese';
export const CALL_URL = BOOKING_URL || LINKEDIN_URL;
/** Intro video on YouTube. Plays full screen from the laptop in the desk tour. */
export const INTRO_VIDEO_ID = 'crrHRV-HEkg';
/** What the 3D laptop screen shows: a still, plus an optional short muted loop that plays only at the laptop stop of the tour
 *  (WebM for most browsers, MP4 for the rest). Leave webm and mp4 empty to show only the still. */
export const LAPTOP_MEDIA = { poster: '/assets/brand/laptop-intro.webp', webm: '/assets/brand/laptop-intro.webm', mp4: '/assets/brand/laptop-intro.mp4' };

export const NAME = 'Mikka Layese';
export const ROLE = 'Fractional GTM & Growth Lead';

/** Headline results, shown under the hero. */
export const proof = [
  { n: '10+ years', l: 'remote digital marketing experience', by: 'Contractor', href: '#resume' },
  { n: '60 days', l: "outperformed the previous year's total performance", by: 'Fintech Company', href: '/work/fintech' },
  { n: '7:1 → 20:1', l: 'client ROI, with the same team and budget', by: 'Marketing Operations Agency', href: '/work/marketing-operations' },
  { n: '30+', l: 'high-caliber software engineers hired', by: 'Blockchain Development Company', href: '/work/blockchain-development' },
];

/** "At a glance": the facts a hiring manager scans for. */
export const glance = [
  { k: 'Role', v: 'GTM / Growth Lead · Marketing Lead' },
  { k: 'Experience', v: '7+ years in marketing, growth and GTM' },
  { k: 'Industries', v: 'AI & SaaS · Fintech · Blockchain · Agency' },
  { k: 'Markets', v: 'UK · Europe / Global markets ·Philippines' },
  { k: 'Based in', v: 'Granada, Spain· remote-first' },
  { k: 'Time zones', v: 'CET, can overlap with UK and APAC' },
  { k: 'Availability', v: '6 days a week' },
  { k: 'Languages', v: 'English · Basic Spanish · Filipino' },
];

/** "You need me if…" */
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
    sticker: { src: '/assets/characters/b-gtm.webp', alt: 'A smiling blue paper-plane character' },
    d: 'Working with founders on what to sell, to whom, and how to launch it.',
    items: ['Positioning & messaging', 'ICP & market research', 'Launch & GTM planning', 'Fundraising & pitch support'],
    tools: ['claude', 'figma'],
    photo: { src: '/assets/skills/gtm.webp', alt: 'A strategist pointing at a wall of colourful sticky notes in a planning session' },
  },
  {
    t: 'Growth & acquisition',
    sticker: { src: '/assets/characters/b-growth.webp', alt: 'A smiling yellow bar-chart character' },
    d: 'Multi-channel plans that find the channels that work, then scale them.',
    items: ['SEO, SEM & GEO', 'Paid acquisition', 'Social organic', 'B2B outbound & lead gen'],
    tools: ['googleads', 'meta', 'semrush'],
    photo: { src: '/assets/skills/growth.webp', alt: 'A hand-drawn rising line chart on paper beside a ruler and pens' },
  },
  {
    t: 'Content & brand',
    sticker: { src: '/assets/characters/b-content.webp', alt: 'A smiling red play-button character' },
    d: 'Content and brand that make people stop, understand and act.',
    items: ['Content marketing', 'Brand strategy', 'Pitch decks & web design', 'Short-form video'],
    tools: ['figma', 'davinci', 'elevenlabs'],
    photo: { src: '/assets/skills/content.webp', alt: 'A tablet showing a hand-lettered A, with headphones and an orange brand book on a desk' },
  },
  {
    t: 'Marketing ops & systems',
    sticker: { src: '/assets/characters/b-ops.webp', alt: 'A smiling black cube robot with a red antenna' },
    d: 'The systems behind growth, so results keep coming after launch.',
    items: ['CRM & pipeline set-up', 'Marketing operations', 'Project management', 'Cross-functional leadership'],
    tools: ['claude', 'hubspot', 'notion'],
    photo: { src: '/assets/skills/ops.webp', alt: 'A hand pinning a process map with connected steps on a whiteboard' },
  },
];

export const tools = ['Figma', 'Framer', 'Webflow', 'DaVinci Resolve', 'Claude', 'ElevenLabs', 'AI Gen tools'];

/** Ways to work together. */
export const engagements = [
  {
    t: 'Fractional GTM lead',
    look: { tone: 'white', character: 'plane', colour: 'blue', poster: '/assets/characters/s-plane.webp' },
    tag: 'Ongoing',
    d: 'I lead your go-to-market and growth part-time: strategy, priorities and hands-on execution with your team.',
    items: ['1–3 days a week', 'Founder-level partner on GTM & PMF', 'Owns the plan, the channels and the numbers'],
  },
  {
    t: 'GTM sprint',
    look: { tone: 'ink', character: 'cube', colour: 'white', poster: '/assets/characters/s-cube.webp' },
    tag: 'Project',
    d: 'A focused project with a clear outcome, such as a launch plan, a new market or a lead-gen system.',
    items: ['2–6 weeks', 'Positioning, ICP & channel plan', 'CRM / funnel built and handed over'],
  },
  {
    t: 'Outsourced Marketing',
    look: { tone: 'yellow', character: 'play', colour: 'red', poster: '/assets/characters/s-play.webp' },
    tag: 'Marketing services',
    d: 'Hand over the day-to-day marketing: I plan, create and run your social media and content.',
    items: ['Social media marketing / Content marketing', 'Strategy, content and publishing', 'Depending on your needs'],
  },
];

export const process = [
  { t: 'Intro call', d: '30 minutes to understand your goals and check that I’m the right fit.' },
  { t: 'Diagnosis', d: 'I audit what you have and find what matters most and what we can skip.' },
  { t: 'Build', d: 'We set up the strategy and system, test it on real work and fix what breaks.' },
  { t: 'Hand-off', d: 'You keep a system your team can run, with or without me.' },
];

export const experience = [
  { co: 'AI Navi Ltd.', role: 'GTM Lead', when: 'Feb 2026 – Present', d: 'Partnering with the founders on fundraising, product-market fit and go-to-market across the core SaaS products.', href: '/work/ai-consulting' },
  { co: 'Jeff.app', role: 'Marketing Project Manager', when: 'Feb 2025 – May 2025', d: 'Led the digital growth strategy for a new brand vertical in the Philippines, aligning research, content, performance marketing and local market needs.', href: '/work/fintech' },
  { co: 'Bitorix', role: 'Marketing & Recruiting Manager', when: 'Aug 2022 – Oct 2024', d: 'Built the B2B client acquisition engine and a talent pipeline from scratch; led brand strategy across channels.', href: '/work/blockchain-development' },
  { co: 'Universal Creative Solutions', role: 'Marketing Manager', when: 'Aug 2019 – Nov 2023', d: 'Ran cross-channel digital strategies for clients: paid media, SEO and CRM operations.', href: '/work/marketing-operations' },
  { co: 'Leightons Opticians & Hearing Care', role: 'Assistant', when: 'Jul 2018 – Feb 2019', d: 'Client communications, scheduling and CRM in a busy retail healthcare setting.' },
];

/** Turns **bold** and [placeholder] markers into HTML. Text is escaped first. */
export function fmt(s: string): string {
  return s
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
}

/** "What people say". Avatars live in public/assets/people/. */
export const testimonials = [
  {
    quote: "Maria is an exceptional addition to any team. She brings enthusiasm to every opportunity, especially in a challenging environment where a diverse range of expertise is required. Maria's contributions have been key to our company's success. She ensured all aspects of our work were cohesive and effective.",
    name: 'Joshua T',
    role: 'Owner, Universal Creative Solutions',
    avatar: '/assets/people/joshua-t.webp',
  },
  {
    quote: 'Beyond her strategic input, Maria served as a crucial liaison—holding me and the team accountable, which significantly boosted the operational efficiency of our content production. I highly recommend Maria for any company seeking a skilled and results-driven Marketing and Operations Manager.',
    name: 'Colin N',
    role: 'Writer, Universal Creative Solutions',
    avatar: '/assets/people/colin-n.webp',
  },
];

/** The dark card next to the testimonials. */
export const testimonialHighlight = {
  quote: 'Maria has implemented new technologies during several business transitions and has built systems from the ground up for clients. She is always willing to learn and adapt her technical skills to new environments making her a rare find as an employee or contractor.',
  n: '100%',
  l: 'Satisfaction rate',
};

// About: three little characters with speech bubbles, each a link
export const aboutCrew = [
  { text: '6M views. Check out my comedy channel!', href: 'https://www.instagram.com/mikkadeniss_', external: true,
    character: 'mic', colour: 'red', accent: 'white', yaw: -0.3, poster: '/assets/characters/a-mic.webp' },
  { text: 'Steal my free tools & resources', href: '/marketing-tools', external: false,
    character: 'toolbox', colour: 'ink', accent: 'red', yaw: 0.05, poster: '/assets/characters/a-toolbox.webp' },
  { text: 'My 5+ yrs nomad life stories are out.', href: 'https://www.youtube.com/watch?v=qEAYJEM71w8&t=282s', external: true,
    character: 'suitcase', colour: 'white', accent: 'red', yaw: 0.3, poster: '/assets/characters/a-suitcase.webp' },
];
