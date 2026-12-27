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
  icon: 'quote' | 'prompts' | 'playbook';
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
    id: 'master-prompts',
    title: 'Master prompts for social media',
    description: 'The AI prompts I use to plan, write and repurpose social posts. Copy, paste, adapt to your brand.',
    action: 'Get the prompts',
    kind: 'freebie',
    href: 'https://docs.google.com/document/d/14czy5WlPrXS9aawVMqJ5e3oEgmVX0YbzIDhtWdIO2f4/edit?usp=sharing',
    icon: 'prompts',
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
