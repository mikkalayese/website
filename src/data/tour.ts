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
    text: "From product positioning and GTM strategy to acquisition, content and marketing operations. I don't just make the plan. I help execute it",
    video: true,
  },
  {
    eyebrow: '01 / 04',
    title: 'AI product GTM',
    text: 'Positioning, market research, product-market fit, messaging, launch strategy and customer acquisition.',
    link: { href: '/work/ai-consulting', label: 'Read case study' },
  },
  {
    eyebrow: '02 / 04',
    title: 'Building Growth Engines',
    text: 'Multi-channel acquisition, SEO, paid media, organic social, lead generation and recruitment funnels.',
    link: { href: '/work/fintech', label: 'Read case study' },
  },
  {
    eyebrow: '03 / 04',
    title: 'Content & Distribution',
    text: 'Content strategy, social media, creative testing, short-form video and audience growth.',
    link: { href: '/work/blockchain-development', label: 'Read case study' },
  },
  {
    eyebrow: '04 / 04',
    title: 'Marketing Operations & Systems',
    text: 'CRM, marketing automation, reporting, workflow integration and performance optimization.',
    link: { href: '/work/marketing-operations', label: 'Read case study' },
  },
  {
    eyebrow: "Let's talk",
    title: "See if I'm the right fit in 30 minutes.",
    text: 'Fractional, project or full-time: book a free intro call and tell me what you need.',
  },
];
