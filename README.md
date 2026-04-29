# uuid-generator

A fast, static-first Next.js microtool for generating UUIDs in the browser with bulk output, quick copy actions, and SEO-friendly utility content.

## Stack

- Next.js App Router
- TypeScript
- Static-first pages with a client-side UUID generator
- Metadata, robots.txt, and sitemap powered by `NEXT_PUBLIC_SITE_URL`

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Environment

Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Pages

- /
- /about
- /privacy
- /terms
- /contact
- /robots.txt
- /sitemap.xml

## Notes

- UUID generation uses the browser `crypto.randomUUID()` API when available.
- Replace the placeholder contact email in `src/lib/site.ts` before launch.

## AdSense later

Do not add AdSense until the final domain is ready and approved. When the site is deployed on its production domain, add the publisher ID, validate policy pages, and place ads carefully to avoid hurting usability.
