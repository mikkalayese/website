// Free tools & resources shown on /marketing-tools.
// "page" tools open a page on this site; "freebie" tools ask for an email first,
// add it to the Brevo freebies list (ID 6, set in wrangler.jsonc), then open the doc.
export interface Tool {
  id: string;
  title: string;
  description: string;
  action: string;
  kind: 'page' | 'freebie';
  href: string;
  icon: 'quote' | 'planner' | 'playbook';
}

export const TOOLS: Tool[] = [
  {
    id: 'quote-template',
    title: 'Image quote template',
    description: 'Turn a line you love into a scroll-stopping social post. Type it, pick your colours, download the image.',
    action: 'Open the template',
    kind: 'page',
    href: '/social-media-post-quote',
    icon: 'quote',
  },
  {
    id: 'weekly-marketing-planner',
    title: 'Weekly marketing planner',
    description: 'One page to run your marketing week: pick three priorities on Monday, take one step a day, report on Friday. Type into it or print it.',
    action: 'Get the planner',
    kind: 'freebie',
    href: '/weekly-marketing-planner.pdf',
    icon: 'planner',
  },
  {
    id: 'content-engine-workbook',
    title: 'Content engine workbook',
    description: 'Plan your 2027 content like you’re opening a shop: 10 parts, 31 exercises and a trading calendar for founders who do their own marketing.',
    action: 'Get the workbook',
    kind: 'freebie',
    href: '/Content-Engine-Workbook-2027.pdf',
    icon: 'playbook',
  },
];
