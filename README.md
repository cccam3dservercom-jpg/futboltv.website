# Fútbol Libre — Astro

Migrated from Next.js to **Astro** for a multi-domain template that runs on **Cloudflare Workers**.

## Stack

- [Astro](https://astro.build) (server output — pages render on demand)
- [@astrojs/cloudflare](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) adapter
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Vanilla JS for interactivity (no React)

## Local dev

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (type-check)
npm run build      # production build → dist/
```

## Multi-domain SEO

Deploy the same template to any domain without editing a site URL. Pages render
on each request, and canonical, OpenGraph, structured data, sitemap and robots
URLs use that request's origin. A deployment at `https://example.com` therefore
uses `https://example.com/...`, while another deployment uses its own domain.
No client-side JavaScript is needed to generate these SEO tags.

When multiple aliases serve the same deployment, each alias is self-canonical.
If those aliases represent one website, configure a Cloudflare redirect to its
preferred domain. Independent websites should have their own useful content.

## Deploy to Cloudflare Workers

The adapter targets **Cloudflare Workers** (Pages is no longer supported by
`@astrojs/cloudflare`). After `npm run build`, Astro generates a default
`wrangler.json` in `dist/server/` (with `dist/client/` served as static assets),
so no wrangler config file is needed at the project root.

```bash
npm run build
npx wrangler deploy
```

Notes:

- **Domain:** SEO URLs automatically follow the incoming domain; no hardcoded
  `site` setting or per-domain rebuild configuration is needed.
- **Custom domain:** add it later in the Cloudflare dashboard under the Worker.
- **Node APIs:** this codebase does not use Node APIs (base64 decoding uses
  `atob`/`TextDecoder`), so no `nodejs_compat` compatibility flag is required.
  If you add code that needs Node built-ins later, add
  `compatibility_flags = ["nodejs_compat"]` to a project-root `wrangler.jsonc`.
- The build output auto-declares a `SESSION` KV namespace (Astro sessions) —
  it is auto-provisioned on deploy and unused by this site.

## Routes

| Route | Description |
|---|---|
| `/` | Home — agenda + channels |
| `/deportes` | Sports list |
| `/en-vivo/[slug]` | Per-channel live player + SEO content |
| `/nosotros`, `/contacto`, `/dmca`, `/politica-de-privacidad`, `/terminos-y-condiciones` | Legal / info pages |
| `/api/agenda` | JSON proxy for the agenda API (on demand) |
| `/sitemap.xml`, `/robots.txt` | SEO |
