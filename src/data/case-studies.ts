// Case studies. Each one gets a card on the homepage and its own page at /work/<slug>.
// Page structure: 01 The challenge · 02 My role · 03 The approach · 04 Execution · 05 The results · 06 What I learned.
// Formatting: **bold**, and [square brackets] for placeholders Mikka still needs to fill in.
// Evidence images live in public/assets/work/. To swap in a real screenshot, drop the file there,
// point `src` at it and remove `illustrative`.

export interface Evidence {
  src: string;
  alt: string;
  caption: string;
  /** True for a representative visual rather than a real screenshot. Shows a small "Illustrative" tag. */
  illustrative?: boolean;
}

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
  /** Photo for the polaroid on the homepage. Swap `src` for your own image in public/assets/work/photos/. */
  photo: { src: string; alt: string };
  /** True while most of the content is still placeholders. */
  draft?: boolean;
  /** 01. The challenge: what was happening before, what was broken or missing. */
  challenge: string[];
  challengePoints?: { t: string; d: string }[];
  /** 02. My role: what I personally owned. `owned` shows as tags (Strategy, Execution, Management, Research). */
  myRole: string[];
  owned: string[];
  /** 03. The approach (intro and outro: the decision and why) and 04. Execution (points: what was built). */
  approach: { t: string; metric?: string; intro: string; points: string[]; outro?: string }[];
  results: { n: string; l: string; d: string }[];
  moreResults?: string[];
  /** 06. What I learned: what I'd repeat, change or do differently. Drafted from the case study for Mikka to edit. */
  learned: string[];
  skills: string[];
  evidence?: Evidence[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'fintech',
    company: 'Jeff.app',
    industry: 'Fintech',
    years: '2025',
    role: 'Marketing Project Manager',
    title: "Beating a full year's results in 60 days for a new fintech vertical",
    summary: 'Led the digital growth strategy for a new brand vertical in the Philippines, using SEO, social organic and paid acquisition together.',
    headline: { n: '60 days', l: "outperformed previous year's total performance" },
    photo: { src: '/assets/work/photos/fintech.webp', alt: 'A small green plant growing out of a pile of coins' },
    myRole: [
      'I led the digital growth strategy and was the main point of contact between marketing research, content, performance marketing and the local team.',
      'I set the channel plan and the weekly priorities, and kept every team working from one plan with one shared view of the numbers.',
    ],
    owned: ['Strategy', 'Management', 'Research'],
    challenge: [
      'Jeff.app was launching a new brand vertical in the Philippines and needed it to grow fast.',
      'The vertical was new to the market. Awareness was low, there was no proven channel mix, and past activity had been run channel by channel with no shared plan.',
      'The work also had to land in a market with its own habits and language, with a lean team spread across research, content, performance marketing and local operations, on a short timeline.',
    ],
    challengePoints: [
      { t: 'Growth', d: 'Find the channels that would bring in users quickly, and make them work together instead of in silos.' },
      { t: 'Alignment', d: 'Get research, content, paid and the local team moving on one plan, with clear priorities each week.' },
    ],
    approach: [
      {
        t: 'Multi-channel growth strategy',
        metric: "Beat last year's total in 60 days",
        intro: 'I built a growth plan that ran three channel types together, so each one supported the others.',
        points: [
          '**SEO:** local keyword research into what people in the Philippines actually search for, a content plan built around those questions, and on-page fixes so the pages could rank.',
          '**Social organic:** clear content pillars (educate, convert, community, engage), a consistent posting calendar, and formats suited to local audiences, from carousels to short video.',
          '**Paid acquisition:** tightly targeted audiences, structured creative testing, and moving budget each week to the ads and audiences that brought in sign-ups.',
        ],
        outro: 'Search built trust, social built reach, and paid scaled what was already working.',
      },
      {
        t: 'Cross-functional leadership',
        intro: 'I kept research, content, performance marketing and local market needs aligned around one plan.',
        points: [
          'Key point of contact across cross-functional teams, so nobody had to chase decisions.',
          'Ran a simple weekly rhythm: priorities, briefs, a shared view of the numbers, and a review of what to double down on.',
          'Adapted messaging, offers and content to local habits and language with input from the local team.',
        ],
      },
    ],
    results: [
      { n: '60 days', l: "Beat last year's total", d: "Surpassed the previous year's total performance in just 60 days." },
      { n: '3', l: 'Channels working as one', d: 'SEO, social organic and paid acquisition on a single plan.' },
      { n: '4', l: 'Teams aligned', d: 'Research, content, performance marketing and the local team.' },
    ],
    moreResults: [
      'A repeatable channel mix the team could keep scaling after launch.',
      'A content calendar and creative testing process the team could run each week.',
      'One shared plan and reporting view instead of channels working in silos.',
    ],
    learned: [
      'Run the channels as one plan from day one. Search, social and paid each made the others work harder.',
      'A short weekly rhythm (priorities, briefs and one shared view of the numbers) kept a spread-out team moving fast.',
      'Next time I’d bring the local team in even earlier: local habits and language shaped what worked more than any channel choice.',
    ],
    skills: ['Growth strategy', 'SEO', 'Social organic', 'Paid acquisition', 'Market research', 'Localisation', 'Cross-functional project management'],
    evidence: [
      { src: '/assets/work/fintech-60-days.svg', alt: 'Bar chart: the first 60 days of the new plan beat the whole previous year', caption: '60 days of the new plan against the whole previous year', illustrative: true },
      { src: '/assets/work/fintech-channel-plan.svg', alt: 'Growth plan diagram connecting SEO, social organic and paid acquisition to sign-ups', caption: 'The multi-channel growth plan', illustrative: true },
      { src: '/assets/work/fintech-content-calendar.svg', alt: 'Weekly social media content calendar with content pillars', caption: 'Weekly social organic content plan', illustrative: true },
    ],
  },
  {
    slug: 'blockchain-development',
    company: 'Bitorix',
    industry: 'Blockchain & software development',
    years: '2022 – 2024',
    role: 'Marketing & Recruiting Manager',
    title: 'Building a dual growth engine for a blockchain development agency',
    summary: 'I built two growth engines from scratch: one to bring in clients, and another to deliver the talent needed to serve them.',
    headline: { n: '30+', l: 'high-caliber software engineers hired' },
    photo: { src: '/assets/work/photos/blockchain-development.webp', alt: 'Software engineers coding on laptops around a shared table' },
    myRole: [
      'I led a dual growth strategy and built two functions from the ground up: a **B2B client acquisition engine** to bring in new business, and a **talent acquisition pipeline** to source specialist engineers.',
      'My role combined growth strategy, marketing, brand development, lead generation, recruitment and hands-on implementation, turning scattered processes into systems the business could scale.',
    ],
    owned: ['Strategy', 'Execution', 'Management', 'Research'],
    challenge: [
      'Bitorix, a blockchain software development agency, needed a more structured way to grow its business and deliver projects for its clients.',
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
    learned: [
      'Building client acquisition and talent acquisition side by side meant new clients could actually be delivered.',
      'Positioning comes first. Once the message was clear, outreach, the pitch deck and the website all got easier.',
      'Next time I’d set up the CRM before the first outreach goes out, so every early conversation is tracked from the start.',
    ],
    skills: ['Growth strategy', 'B2B lead generation', 'Market research', 'ICP & positioning', 'CRM & pipeline', 'Outbound & email', 'Talent acquisition', 'Brand strategy', 'Figma & pitch decks', 'Project management'],
    evidence: [
      { src: '/assets/work/blockchain-crm-pipeline.svg', alt: 'CRM sales pipeline board with stages from new lead to won', caption: 'The B2B CRM pipeline, from first touch to signed deal', illustrative: true },
      { src: '/assets/work/blockchain-outreach-sequence.svg', alt: 'Four-step outbound email sequence', caption: 'Outbound email sequence for target accounts', illustrative: true },
      { src: '/assets/work/blockchain-talent-funnel.svg', alt: 'Recruitment funnel from sourced to offers, with 30+ engineers secured', caption: 'Full-cycle recruitment pipeline for Paxful', illustrative: true },
      { src: '/assets/work/blockchain-pitch-deck.svg', alt: 'Title slide of a software development pitch deck', caption: 'Corporate pitch deck (2022)', illustrative: true },
    ],
  },
  {
    slug: 'marketing-operations',
    company: 'Universal Creative Solutions',
    industry: 'Marketing agency',
    years: '2019 – 2023',
    role: 'Marketing Manager',
    title: 'Tripling client ROI without a bigger team or budget',
    summary: 'Ran cross-channel strategies for agency clients, combining paid media, SEO and CRM operations.',
    headline: { n: '7:1 → 20:1', l: 'client ROI, with 100%+ revenue growth' },
    photo: { src: '/assets/work/photos/marketing-operations.webp', alt: 'A laptop showing a marketing analytics dashboard with charts' },
    myRole: [
      'As Marketing Manager, I ran cross-channel digital strategies for the agency’s clients, managing paid media, SEO and CRM operations.',
      'I owned both the plan and the day-to-day running of the channels: account structure and creative tests, SEO content, CRM follow-up and reporting.',
    ],
    owned: ['Strategy', 'Execution', 'Management'],
    challenge: [
      'The agency served small and mid-sized businesses that needed every marketing dollar to pay back. Their paid media, SEO and follow-up were run as separate jobs, so good leads went cold and budget kept flowing to campaigns that had stopped working.',
      'Reporting was manual and slow, which made it hard to see what was really driving revenue. Hiring more people or asking clients for bigger budgets was not an option, so results had to come from running the existing resources better.',
    ],
    challengePoints: [
      { t: 'Efficiency', d: 'Stop wasted ad spend and put each client’s budget behind the campaigns that actually brought in revenue.' },
      { t: 'Systems', d: 'Connect paid, SEO and CRM so every lead was captured, followed up and tracked to a sale.' },
    ],
    approach: [
      {
        t: 'Cross-channel strategy',
        metric: 'ROI from 7:1 to 20:1',
        intro: 'I connected paid media, SEO and CRM so each channel fed the next one.',
        points: [
          '**Paid media:** restructured accounts around what each client sold, tightened targeting, and ran regular creative tests so spend went to the winners.',
          '**SEO:** local and on-page SEO plus content built around buyer questions, bringing in steady, lower-cost leads alongside paid.',
          '**CRM operations:** made sure every lead was captured in the CRM, with automated nurture sequences and fast follow-up so fewer leads went cold.',
        ],
        outro: 'Paid and SEO brought in the leads, the CRM kept them warm, and reporting decided where the money went next.',
      },
      {
        t: 'Doing more with the same resources',
        metric: '100%+ revenue growth',
        intro: 'I grew results by removing waste and automating the busywork, not by adding headcount or budget.',
        points: [
          'Cut campaigns and keywords that were spending without converting, and moved that budget to proven performers.',
          'Reused strong content across channels instead of making everything from scratch.',
          'Automated reporting into one simple dashboard, so weekly reviews focused on decisions, not spreadsheets.',
        ],
      },
    ],
    results: [
      { n: '7:1 → 20:1', l: 'Client ROI', d: 'Return on investment almost tripled.' },
      { n: '100%+', l: 'Revenue growth', d: 'Revenue more than doubled.' },
      { n: '0', l: 'Extra team or budget', d: 'All of it with the same team size and budget.' },
    ],
    moreResults: [
      'A connected paid, SEO and CRM system the agency could reuse for new clients.',
      'Automated lead follow-up, so good leads stopped going cold.',
      'Simple, regular reporting that showed clients exactly what their budget was doing.',
    ],
    learned: [
      'Better results often come from removing waste before adding anything new.',
      'The CRM is where paid and SEO spend pays back: fast follow-up mattered as much as the ads.',
      'Automate reporting early. It turns weekly reviews into decisions instead of spreadsheet work.',
    ],
    skills: ['Paid media', 'SEO', 'CRM operations', 'Marketing automation', 'Cross-channel strategy', 'Client management', 'Reporting'],
    evidence: [
      { src: '/assets/work/marketing-ops-roi.svg', alt: 'Bar chart of client ROI rising from 7:1 to 20:1', caption: 'Client ROI before and after, with the same team and budget', illustrative: true },
      { src: '/assets/work/marketing-ops-system.svg', alt: 'Diagram connecting paid media, SEO, CRM follow-up and reporting', caption: 'The connected marketing system', illustrative: true },
      { src: '/assets/work/marketing-ops-dashboard.svg', alt: 'Client reporting dashboard with ROI, revenue growth and a revenue trend line', caption: 'Monthly client reporting dashboard', illustrative: true },
    ],
  },
  {
    slug: 'ai-consulting',
    company: 'AI Navi Ltd.',
    industry: 'AI & SaaS',
    years: '2026 – now',
    role: 'GTM Lead',
    title: 'Shaping go-to-market for an AI SaaS company',
    summary: 'Working with the founders on fundraising, product-market fit and go-to-market across the core SaaS products.',
    headline: { n: '3 SaaS products', l: 'Worked with founders on product discovery, gtm and launch' },
    photo: { src: '/assets/work/photos/ai-consulting.webp', alt: 'A founder presenting to his team in a bright startup office' },
    myRole: [
      'As GTM Lead, I partner closely with the founders on fundraising, product-market fit and go-to-market strategy across the **3 core SaaS products**, shaping growth priorities and speeding up commercial traction.',
      'That covers customer and founder interviews, positioning, pricing input, launch plans and the investor story.',
    ],
    owned: ['Strategy', 'Research'],
    challenge: [
      'AI Navi is an AI company building a family of SaaS products that help businesses put AI to work on real, everyday jobs.',
      'The products were built and promising, but the company was still early: each product needed a sharp ideal customer, a clear reason to buy now and a repeatable way to reach the right people.',
      'At the same time the founders were preparing to raise, which meant the story for customers and the story for investors had to line up, and both needed proof.',
    ],
    challengePoints: [
      { t: 'Product-market fit', d: 'Find who each product is really for, what they’ll pay for, and how to prove it quickly.' },
      { t: 'Go-to-market & funding', d: 'Turn that into a launch plan, and a fundraising narrative investors can believe.' },
    ],
    approach: [
      {
        t: 'GTM & product-market fit',
        metric: '3 SaaS products',
        intro: 'I treat GTM as a sequence: discover, validate, launch, then scale only what works.',
        points: [
          '**ICP & positioning:** customer and founder interviews plus market and competitor mapping to define who each product is for and why it wins.',
          '**Pricing & packaging:** input on plans, offers and what to test first with early adopters.',
          '**Launch plan & channels:** a focused launch plan per product, the sales and demo assets to support it, and the few channels worth testing first.',
        ],
        outro: 'The result is one GTM playbook the team can reuse across the product line.',
      },
      {
        t: 'Fundraising support',
        intro: 'I help the founders tell a clear, credible story to investors.',
        points: [
          '**Pitch narrative:** the problem and who has it, why now, why this team, and the ask.',
          '**Market & traction story:** market sizing, competitive landscape and how the GTM plan turns into traction.',
          'Keeping the investor story and the customer story consistent, so each one strengthens the other.',
        ],
      },
    ],
    results: [
      { n: '3', l: 'SaaS products', d: 'GTM and product-market fit work across the core product line.' },
      { n: '1', l: 'Shared GTM playbook', d: 'Discover, validate, launch, scale: reusable for every product.' },
      { n: '1', l: 'Investor narrative', d: 'A clear fundraising story built with the founders.' },
    ],
    moreResults: [
      'Clearer ideal customer and positioning for each product.',
      'Growth priorities the founders and team agree on.',
      'Customer and investor messaging that tell the same story.',
    ],
    learned: [
      'Treating GTM as a sequence (discover, validate, launch, then scale) keeps a small team focused on what’s proven.',
      'Building the customer story and the investor story together means each one strengthens the other.',
      'Proof beats polish: early customer conversations shape the plan more than any deck.',
    ],
    skills: ['GTM strategy', 'Product-market fit', 'ICP & positioning', 'Pricing & packaging', 'Fundraising support', 'Pitch narrative', 'Founder partnership'],
    evidence: [
      { src: '/assets/work/ai-gtm-roadmap.svg', alt: 'Four-phase go-to-market roadmap: discover, validate, launch, scale', caption: 'GTM roadmap across the product line', illustrative: true },
      { src: '/assets/work/ai-positioning-canvas.svg', alt: 'Positioning canvas with ideal customer, problem, answer and channels', caption: 'ICP & positioning canvas, one per product', illustrative: true },
      { src: '/assets/work/ai-investor-narrative.svg', alt: 'Investor deck title slide', caption: 'Investor narrative for fundraising', illustrative: true },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
