# PIX-STICK Official Website (`pixsstick.com`)

A free, static, premium B2B export website for PIX-STICK flexible LED devil eyes. No inquiry forms, no shopping cart, no online payment, no backend or database — just a fast, SEO/GEO-friendly brand and product catalog site.

Built with **Astro 6 + Tailwind CSS 4**, based on the open-source B2B foreign-trade template [SailCay](https://github.com/SailCay/sailcay) (MIT License). See `LICENSE` and `CREDITS.md` for attribution.

## Local development

```bash
npm install
npm run dev      # http://localhost:8100
npm run build    # static output in dist/
npm run preview
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, brand story, 7-model width comparison, featured models, spec matrix, engineering, applications, app modes, factory, FAQ |
| `/products/` | All 7 models grouped by Compact / Medium / Wide + full comparison table |
| `/products/[slug]/` | 7 individual product pages with complete specs, packaging and JSON-LD Product data |
| `/applications/` | Trucks, taxis, storefronts, DIY & events |
| `/about/` | Shenzhen Pix Technology factory, patents and certifications |
| `/support/` | Installation steps, app modes, FAQ |
| `/catalog/` | Downloadable 2027 PDF catalog and PPT deck |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Search engine & AI-search (GEO) discovery files |

## Free hosting & connecting `pixsstick.com`

The site is 100% static (`dist/`), so hosting costs **$0**. Two recommended free options:

### Option A — GitHub Pages (simplest)

1. Push this repository to GitHub (`main` branch).
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
3. `public/CNAME` already contains `pixsstick.com`, so GitHub Pages will use your custom domain automatically.
4. At your domain registrar (where `pixsstick.com` is registered), add DNS records:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `<your-github-username>.github.io` |

5. Back in **Settings → Pages**, tick **Enforce HTTPS** once the domain validates.

### Option B — Cloudflare Pages (fastest global CDN, free)

1. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git** → select this repo.
2. Build command: `npm run build`; Build output directory: `dist`.
3. Add custom domain `pixsstick.com` in the project's **Custom domains** tab; Cloudflare gives you the exact `A` / `CNAME` records to set at your registrar (or transfer nameservers to Cloudflare).

> `SITE_URL` controls canonical URLs, Open Graph, JSON-LD and sitemap. It defaults to `https://pixsstick.com`; to preview under another origin, set `SITE_URL=https://your-staging-domain` during build.

## Updating content

- Product specs, FAQs, applications and factory facts: `src/data/site.ts`
- Downloadable catalog files: `public/downloads/`
- Images: `public/images/`
- Brand colors and typography: `src/styles/global.css`

## License

MIT. Original template structure and SEO utilities adapted from SailCay (MIT), copyright SailCay contributors. All PIX-STICK product copy, specifications and imagery belong to Shenzhen Pix Technology / PIX-STICK.
