// Case studies. Each one gets a card on the homepage and its own page at /work/<slug>.
// Formatting: **bold**, and [square brackets] for placeholders Mikka still needs to fill in.

export interface CaseStudy {
  slug: string;
  company: string;
  industry: string;
  years: string;
  role: string;
  /** Short line for cards and the page header. */
  title: string;
  summary: string;
  headline: { n: string; l: string };
  /** True while most of the content is still placeholders. */
  draft?: boolean;
  overview: string[];
  challenge: string[];
  challengePoints?: { t: string; d: string }[];
  approach: { t: string; metric?: string; intro: string; points: string[]; outro?: string }[];
  results: { n: string; l: string; d: string }[];
  moreResults?: string[];
  skills: string[];
  evidence?: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'jeff-app',
    company: 'Jeff.app',
    industry: 'Fintech',
    years: '2025',
    role: 'Marketing Project Manager',
    title: "Beating a full year's results in 60 days for a new fintech vertical",
    summary: 'Led the digital growth strategy for a new brand vertical in the Philippines, using SEO, social organic and paid acquisition together.',
    headline: { n: '60 days', l: "to beat the previous year's total performance" },
    draft: true,
    overview: [
      'Jeff.app was launching a new brand vertical in the Philippines and needed it to grow fast.',
      'I led the digital growth strategy and was the main point of contact between marketing research, content, performance marketing and the local team.',
    ],
    challenge: [
      '[What was the situation before you joined? e.g. the vertical was new, had little awareness and no proven channels.]',
      '[What made it hard? e.g. a new market, a small team, a tight timeline, a limited budget.]',
    ],
    approach: [
      {
        t: 'Multi-channel growth strategy',
        intro: 'I built a growth plan that ran three channel types together, so each one supported the others.',
        points: [
          '**SEO:** [What you did, e.g. keyword strategy for local search, content plan, on-page fixes.]',
          '**Social organic:** [What you did, e.g. content pillars, posting cadence, community.]',
          '**Paid acquisition:** [What you did, e.g. channels, targeting, creative testing, budget.]',
        ],
      },
      {
        t: 'Cross-functional leadership',
        intro: 'I kept research, content, performance marketing and local market needs aligned around one plan.',
        points: [
          'Key point of contact across cross-functional teams.',
          '[How you ran it, e.g. weekly priorities, shared dashboard, briefs.]',
          '[How you adapted it to the local market.]',
        ],
      },
    ],
    results: [
      { n: '60 days', l: "Beat last year's total", d: "Surpassed the previous year's total performance in just 60 days." },
      { n: '[X%]', l: '[Traffic / sign-up growth]', d: '[Add a second number if you have one.]' },
      { n: '[X]', l: '[Cost or efficiency metric]', d: '[e.g. lower cost per acquisition.]' },
    ],
    skills: ['Growth strategy', 'SEO', 'Social organic', 'Paid acquisition', 'Market research', 'Cross-functional project management'],
    evidence: ['[Screenshot of results dashboard]', '[Example campaign or content]'],
  },
  {
    slug: 'bitorix',
    company: 'Bitorix',
    industry: 'Blockchain & software development',
    years: '2022 – 2024',
    role: 'Marketing & Recruiting Manager',
    title: 'Building a dual growth engine for a blockchain development agency',
    summary: 'I built two growth engines from scratch: one to bring in clients, and another to deliver the talent needed to serve them.',
    headline: { n: '20+', l: 'qualified B2B leads in the first 30 days' },
    overview: [
      'Bitorix, a blockchain software development agency, needed a more structured way to grow its business and deliver projects for its clients.',
      'I led a dual growth strategy and built two functions from the ground up: a **B2B client acquisition engine** to bring in new business, and a **talent acquisition pipeline** to source specialist engineers.',
      'My role combined growth strategy, marketing, brand development, lead generation, recruitment and hands-on implementation, turning scattered processes into systems the business could scale.',
    ],
    challenge: [
      'When I joined, client acquisition was mostly reactive. There was no clearly defined market position, no structured marketing strategy and no predictable sales pipeline.',
      'At the same time, delivering projects in the competitive blockchain market needed access to highly specialised engineering talent. Neither function had any systems in place, so both had to be built from scratch.',
    ],
    challengePoints: [
      { t: 'Business growth', d: 'Set a clear market position and build a repeatable B2B lead generation system to attract and convert new clients.' },
      { t: 'Talent acquisition', d: 'Create a structured recruitment process that could find and secure experienced engineers for demanding client projects.' },
    ],
    approach: [
      {
        t: 'B2B growth strategy & lead generation',
        metric: '20+ qualified leads in 30 days',
        intro: "I developed and implemented Bitorix's first B2B marketing and lead generation strategy.",
        points: [
          '**Market research & competitor analysis:** audited existing acquisition methods and researched competitors’ positioning, messaging, outreach and digital presence to find gaps.',
          '**ICP development:** analysed existing clients and market opportunities to define ideal customer profiles and prioritise high-value prospects.',
          '**Positioning & messaging:** set a clearer market position and messaging framework for Bitorix’s technical strengths.',
          '**Outbound strategy:** built targeted outreach campaigns, including prospect research, email sequences and lead generation workflows.',
          '**CRM implementation:** set up the CRM and pipeline to organise prospects, track conversations, manage follow-ups and speed up sales.',
        ],
        outro: 'The result was a structured B2B acquisition process that replaced ad-hoc outreach with a repeatable growth system.',
      },
      {
        t: 'Strategic talent acquisition',
        metric: '30+ engineers sourced and secured',
        intro: 'For key client Paxful, I designed and ran a full-cycle recruitment campaign to scale its engineering team.',
        points: [
          'Developed a targeted sourcing strategy to find experienced software engineers with the right technical skills.',
          'Found and engaged candidates in competitive blockchain and software talent markets.',
          'Managed the full process, from first outreach and screening to interviews and final offers.',
          'Kept communication between candidates and the client fast and smooth.',
        ],
        outro: "This secured more than 30 engineers and supported the client's team expansion and project delivery.",
      },
      {
        t: 'Brand development & creative direction',
        intro: "I worked on brand identity, digital presence and marketing assets to strengthen Bitorix's positioning and support business development.",
        points: [
          '**Bitorix corporate pitch deck (2022):** contributed to the design of the company pitch deck, turning its development capabilities into a clear business presentation.',
          '**NFT marketplace concept:** helped design a Figma mockup for a client’s NFT marketplace built to compete with OpenSea.',
          '**Quantum London Gallery:** helped with the rebrand and website revamp, matching the identity to the high-end art market.',
        ],
      },
    ],
    results: [
      { n: '20+', l: 'Qualified B2B leads', d: 'Generated in the first 30 days after launching the new marketing.' },
      { n: '30+', l: 'Engineers sourced and secured', d: 'For key client Paxful’s team expansion.' },
      { n: '2', l: 'Growth functions built', d: 'B2B client acquisition and talent acquisition, both from scratch.' },
      { n: '1', l: 'Scalable CRM pipeline', d: 'For ongoing prospect management and follow-ups.' },
    ],
    moreResults: [
      'A repeatable B2B outreach and lead management process.',
      "Stronger market positioning and digital presence for Bitorix.",
      'Brand and design projects delivered for Bitorix and its clients.',
      'A structured way to source and secure specialist technical talent.',
    ],
    skills: ['Growth strategy', 'B2B lead generation', 'Market research', 'ICP & positioning', 'CRM & pipeline', 'Outbound & email', 'Talent acquisition', 'Brand strategy', 'Figma & pitch decks', 'Project management'],
    evidence: ['[Screenshot of the CRM pipeline]', '[Example outreach email or sequence]', '[Pitch deck preview]', '[Before / after of the Quantum London Gallery site]'],
  },
  {
    slug: 'universal-creative-solutions',
    company: 'Universal Creative Solutions',
    industry: 'Marketing agency',
    years: '2019 – 2023',
    role: 'Marketing Manager',
    title: 'Tripling client ROI without a bigger team or budget',
    summary: 'Ran cross-channel strategies for agency clients, combining paid media, SEO and CRM operations.',
    headline: { n: '7:1 → 20:1', l: 'client ROI, with 100%+ revenue growth' },
    draft: true,
    overview: [
      'Universal Creative Solutions is a marketing agency. As Marketing Manager, I ran cross-channel digital strategies for its clients, managing paid media, SEO and CRM operations.',
      'I raised client ROI from 7:1 to over 20:1 and delivered 100%+ revenue growth, without adding people or budget.',
    ],
    challenge: [
      '[Who was the client, or what type of clients? e.g. local service businesses, ecommerce.]',
      '[What was holding results back? e.g. wasted ad spend, channels not connected, no follow-up system.]',
    ],
    approach: [
      {
        t: 'Cross-channel strategy',
        intro: 'I connected paid media, SEO and CRM so each channel fed the next one.',
        points: [
          '**Paid media:** [What you changed, e.g. account structure, targeting, creative testing.]',
          '**SEO:** [What you did, e.g. local SEO, content, technical fixes.]',
          '**CRM operations:** [What you set up, e.g. lead nurturing, follow-ups, automations.]',
        ],
      },
      {
        t: 'Doing more with the same resources',
        intro: '[How you grew results without more team or budget, e.g. cut wasted spend, reused content, automated reporting.]',
        points: ['[Key decision 1]', '[Key decision 2]'],
      },
    ],
    results: [
      { n: '7:1 → 20:1', l: 'Client ROI', d: 'Return on investment almost tripled.' },
      { n: '100%+', l: 'Revenue growth', d: 'Revenue more than doubled.' },
      { n: '0', l: 'Extra team or budget', d: 'All of it with the same team size and budget.' },
    ],
    skills: ['Paid media', 'SEO', 'CRM operations', 'Cross-channel strategy', 'Client management', 'Reporting'],
    evidence: ['[Screenshot of ROI or revenue report]', '[Example campaign]'],
  },
  {
    slug: 'ai-navi',
    company: 'AI Navi Ltd.',
    industry: 'AI & SaaS',
    years: '2026 – now',
    role: 'GTM Lead',
    title: 'Shaping go-to-market for an AI SaaS company',
    summary: 'Working with the founders on fundraising, product-market fit and go-to-market across the core SaaS products.',
    headline: { n: '[X]', l: '[Headline result, e.g. pilots signed, pipeline built]' },
    draft: true,
    overview: [
      'AI Navi builds [what the products do, in one line].',
      'As GTM Lead, I partner closely with the founders on fundraising, product-market fit and go-to-market strategy across the core SaaS products, shaping growth priorities and speeding up commercial traction.',
    ],
    challenge: [
      '[Where was the company when you joined? e.g. product built, early users, no repeatable GTM.]',
      '[What did the founders need most? e.g. a clear ICP, a launch plan, a story for investors.]',
    ],
    approach: [
      {
        t: 'GTM & product-market fit',
        intro: '[How you approached GTM and PMF.]',
        points: ['[e.g. ICP and positioning work]', '[e.g. pricing or packaging input]', '[e.g. launch plan and channels]'],
      },
      {
        t: 'Fundraising support',
        intro: '[How you supported fundraising.]',
        points: ['[e.g. pitch deck and narrative]', '[e.g. market sizing, traction story]'],
      },
    ],
    results: [
      { n: '[X]', l: '[Result 1]', d: '[Short detail]' },
      { n: '[X]', l: '[Result 2]', d: '[Short detail]' },
    ],
    skills: ['GTM strategy', 'Product-market fit', 'Fundraising support', 'Positioning', 'Founder partnership'],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
