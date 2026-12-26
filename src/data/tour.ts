// Stops of the 3D desk tour in the hero, in order.
// The camera flies to each one; the caption shows beside (desktop) or under (phone) the scene.

export interface TourStop {
  eyebrow: string;
  title: string;
  text: string;
  link?: { href: string; label: string };
  /** Shows a button that plays the intro video. */
  video?: boolean;
}

export const tourStops: TourStop[] = [
  {
    eyebrow: 'The tour',
    title: 'Scroll up to explore',
    text: 'Scroll or swipe up, or use the arrow keys, to move around the desk. Press Esc to leave at any time.',
  },
  {
    eyebrow: "Hi, I'm Mikka",
    title: 'I turn early-stage products into market-ready growth engines.',
    text: "From product positioning and GTM strategy to acquisition, content and marketing operations. I don't just make the plan. I help execute it.",
    video: true,
  },
  {
    eyebrow: '01 · GTM strategy & PMF',
    title: 'What to sell, to whom, and how to launch it.',
    text: 'At AI Navi I partner with the founders on fundraising, product-market fit and go-to-market across the core SaaS products.',
    link: { href: '/work/ai-consulting', label: 'AI Navi case study' },
  },
  {
    eyebrow: '02 · Growth & acquisition',
    title: 'Find the channels that work, then scale them.',
    text: "At Jeff.app, a multi-channel plan across SEO, social organic and paid beat the previous year's total performance in 60 days.",
    link: { href: '/work/fintech', label: 'Jeff.app case study' },
  },
  {
    eyebrow: '03 · Content & brand',
    title: 'Content and brand people stop for.',
    text: 'At Bitorix I set a clearer market position and messaging, and led brand strategy across channels. My own comedy channel has 4M+ views.',
    link: { href: '/work/blockchain-development', label: 'Bitorix case study' },
  },
  {
    eyebrow: '04 · Marketing ops & systems',
    title: 'The systems that keep growth coming.',
    text: 'At Universal Creative Solutions, connecting paid media, SEO and CRM took client ROI from 7:1 to over 20:1 with the same team and budget.',
    link: { href: '/work/marketing-operations', label: 'UCS case study' },
  },
  {
    eyebrow: "Let's talk",
    title: "See if I'm the right fit in 30 minutes.",
    text: 'Fractional, project or full-time: book a free intro call and tell me what you need.',
  },
];
