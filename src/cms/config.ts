// Sveltia CMS: the blog editor at /admin (https://sveltiacms.app).
// It signs in to GitHub, and each save is a commit to main, which Cloudflare then deploys.
// Images go to the Cloudflare R2 bucket below once R2_ACCESS_KEY_ID is filled in; until then they
// are saved in the repo under public/images/posts. Only the Access Key ID goes here: it's safe to
// share. The Secret Access Key is typed into the editor once (Settings) and stays in your browser.
import type { CmsConfig } from '@sveltia/cms';

const R2_ACCESS_KEY_ID = '9a4dbfd12946a4e09d82439aec59c59d';
const r2 = {
  default: true,
  label: 'Cloudflare R2',
  access_key_id: R2_ACCESS_KEY_ID,
  bucket: 'mikka-blog-media',
  account_id: '39dd2c0232d8913e704cb1abc8b09adb',
  public_url: 'https://pub-9d4a024176404591983141e9143f15d4.r2.dev',
  prefix: 'posts/',
};

export const cmsConfig: CmsConfig = {
  load_config_file: false,
  backend: {
    name: 'github',
    repo: 'mikkalayese/website',
    branch: 'main',
    commit_messages: {
      create: 'Blog: new post “{{slug}}”',
      update: 'Blog: update “{{slug}}”',
      delete: 'Blog: delete “{{slug}}”',
      uploadMedia: 'Blog: upload “{{path}}”',
      deleteMedia: 'Blog: delete “{{path}}”',
    },
  },
  site_url: 'https://marketing.mikkalayese.workers.dev',
  display_url: 'https://marketing.mikkalayese.workers.dev/blog',
  media_folder: 'public/images/posts',
  public_folder: '/images/posts',
  ...(R2_ACCESS_KEY_ID ? { media_libraries: { cloudflare_r2: r2 } } : {}),
  collections: [
    {
      name: 'posts',
      label: 'Blog posts',
      label_singular: 'Blog post',
      description: 'Posts on /blog. A post stays hidden on the live site while Draft is on.',
      folder: 'src/content/posts',
      extension: 'md',
      format: 'frontmatter',
      create: true,
      slug: '{{slug}}',
      identifier_field: 'title',
      summary: '{{title}}',
      sortable_fields: ['publishedDate', 'title'],
      fields: [
        { name: 'title', label: 'Title', widget: 'string' },
        {
          name: 'summary', label: 'Summary', widget: 'text', required: false,
          hint: 'One or two sentences. Shown on cards and in search results.',
        },
        { name: 'publishedDate', label: 'Published date', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD' },
        {
          name: 'pillar', label: 'Pillar', widget: 'select', default: 'work',
          options: [
            { label: 'Work Hacking', value: 'work' },
            { label: 'Skill Hacking', value: 'skill' },
            { label: 'Leverage Hacking', value: 'leverage' },
            { label: 'Life Hacking', value: 'life' },
          ],
        },
        {
          name: 'coverImage', label: 'Cover image', widget: 'image', required: false,
          hint: 'Landscape works best (about 1600×1000). Keep it under 1 MB.',
        },
        {
          name: 'draft', label: 'Draft', widget: 'boolean', default: true,
          hint: 'Turn this off to publish. Drafts are saved but hidden on the live site.',
        },
        { name: 'body', label: 'Post', widget: 'markdown' },
      ],
    },
  ],
};
