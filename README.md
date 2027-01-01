# mikka — Work-Life Hacking

An [Astro](https://astro.build) site with a blog written in [Sveltia CMS](https://sveltiacms.app) at `/admin`, served as static files by a Cloudflare Worker. Newsletter signups go to Brevo through the same Worker.

```
src/pages/            index, work-with-me, blog (list + one page per post)
src/layouts/Base.astro   nav + footer shared by every page
src/components/       PostCard and the other page parts
src/content/posts/    your blog posts (Markdown, one file each; the file name is the URL)
src/content.config.ts the fields a post can have (title, summary, date, pillar, cover, draft)
src/cms/config.ts     the blog editor's setup (GitHub repo, R2 bucket, fields)
src/pages/admin/      the blog editor page (/admin)
public/assets/        styles.css, main.js, images
public/images/posts/  older blog images (new uploads go to the R2 bucket mikka-blog-media)
src/worker.js         Cloudflare Worker: /api/subscribe (Brevo) and /api/status
wrangler.jsonc        Worker config (serves ./dist)
```

## Write a post (from any browser)
1. Open **https://marketing.mikkalayese.workers.dev/admin**
2. Click **Sign In Using Access Token** and paste your GitHub token (see "One-time setup" below). The browser remembers it.
3. Click **Blog posts → New**. Fill in Title, Summary, Published date, Pillar and Cover image, then write the post.
4. New posts start as **Draft**: saved, but hidden on the live site. **Turn Draft off** when you want it live.
5. Click **Save**. Each save is a commit to `main`; Cloudflare rebuilds and the change is live in about a minute, on `/blog`, the homepage blog section (newest 3) and the post's own page `/blog/your-post`.

Tip: keep images under about 1 MB.

## One-time setup
**GitHub token** (lets the editor save posts to this repo):
GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
Repository access: **Only select repositories → mikkalayese/website**. Permissions: **Contents → Read and write**. Copy the token and paste it into the editor's sign-in screen. Don't share it or commit it.

**Cloudflare R2 for images** (bucket `mikka-blog-media`, public at `https://pub-9d4a024176404591983141e9143f15d4.r2.dev`):
1. Cloudflare dashboard → **R2** → **Manage API tokens** → **Create API token**.
2. Permissions: **Object Read & Write**, applied to the bucket **mikka-blog-media** only. Create it.
3. Put the **Access Key ID** in `R2_ACCESS_KEY_ID` in `src/cms/config.ts` (it's safe to share; the editor needs it).
4. In the editor, open **Settings** (your avatar, top right) → **Media storage** → Cloudflare R2 and paste the **Secret Access Key**. It stays in your browser; never commit it.

Step 3 is done: uploads go to R2. Images from before the switch stay in `public/images/posts`.

**Editing on your computer** (optional): `npm install`, `npm run dev`, then open http://localhost:4321/admin and choose **Work with Local Repository** (Chrome or Edge), and pick this folder. Drafts show on your computer with a "Draft" badge. Commit and push when you're done.

## Commands
| | |
|---|---|
| `npm run dev` | Site + blog editor on localhost:4321 (`/admin`) |
| `npm run build` | Build the static site into `dist/` |
| `npx wrangler dev` | After a build: run the site exactly as Cloudflare serves it (incl. `/api/*`) |

The signup form shows an error in `npm run dev` because `/api/subscribe` only exists in the Worker; use `npx wrangler dev` to test it.

## Cloudflare
Cloudflare's Workers Builds ignores the `build.command` in `wrangler.jsonc`, so the site is built by the **`postinstall`** script in `package.json`: Cloudflare always runs `npm install` first, which builds `dist/`, and then `npx wrangler deploy` uploads it. No build command is needed in the dashboard (adding `npm run build` there is harmless, just a second build).

`npm install` therefore also builds the site locally; that is expected. If the build complains about the Node version, add the build variable `NODE_VERSION` = `22` (Workers & Pages → **marketing** → Settings → Build).

If a merge to `main` doesn't deploy (no new build in Workers & Pages -> marketing -> Deployments -> View build history after a couple of minutes), retry it there with **Retry build**, or push any small change to `main` to start a fresh build.

## Brevo signups
All signup forms post to `/api/subscribe` (`src/worker.js`), which adds the email to the Brevo list **"newsletter sign ups"** (ID 5). Existing contacts are updated and added to the list.

The Brevo API key is a **secret** and must never be committed. In Cloudflare: Workers & Pages → **marketing** → Settings → Variables and secrets → add a **Secret** named exactly `BREVO_API_KEY`. `/api/status` shows whether the key and list are working (it never shows the key).

## Design tokens
Accent red `#EE3D4C`, ice/white backgrounds and fonts are the CSS variables at the top of `public/assets/styles.css`. Handwritten accents use Caveat (the `--serif` variable keeps its old name).
