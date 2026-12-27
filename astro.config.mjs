import { defineConfig } from 'astro/config';

// Plain static site served by the Cloudflare Worker. The blog editor is Sveltia CMS at /admin
// (src/pages/admin, configured in src/cms/config.ts).
export default defineConfig({
  // Keep the existing URLs: /page.html style files, served by Cloudflare.
  build: { format: 'file' },
  // The old "Work with me" page now lives on the homepage.
  redirects: {
    '/work-with-me': '/#services',
    // Case studies moved to industry URLs. Old links (and the short versions) still work.
    '/work/jeff-app': '/work/fintech',
    '/work/bitorix': '/work/blockchain-development',
    '/work/universal-creative-solutions': '/work/marketing-operations',
    '/work/ai-navi': '/work/ai-consulting',
    '/fintech': '/work/fintech',
    '/blockchain-development': '/work/blockchain-development',
    '/marketing-operations': '/work/marketing-operations',
    '/ai-consulting': '/work/ai-consulting',
  },
});
