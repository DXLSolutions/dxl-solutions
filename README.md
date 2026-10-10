# DXL Solutions

Marketing site for **DXL Solutions**, the creative and technology arm of DXL (Dewan × Lakhmir), Karachi. Websites and web apps, mobile apps, marketing and social, branding and design for companies in the UK, the Gulf, the US and Pakistan.

Live at: https://solutions.dxl.global

## Stack

Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, Framer Motion, lucide-react. General Sans is self hosted in `src/fonts/`, and the DXL Vertex mark lives in `src/components/brand/`. Every page is prerendered as static HTML.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Structure

| Path | What |
| --- | --- |
| `src/lib/site.ts` | Contact details (email, WhatsApp, location) and nav. Change the email here only. |
| `src/lib/services.ts` | Content for the four service pages (`/services/[slug]`). |
| `src/lib/work.ts` | Concept projects (invented brands, always labelled "Concept project"). |
| `src/components/mockups/` | Code drawn CSS/SVG mockups for concept work. No external images. |
| `next.config.ts` | Security headers and CSP. |

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL. Defaults to `https://solutions.dxl.global`. |

## Contact

There is no form. Visitors reach us by email or WhatsApp. Both live in `src/lib/site.ts` (`email`, `whatsapp`, `whatsappDisplay`).

## Deploy on Vercel

1. Push this repository to GitHub and import it in Vercel (framework preset: Next.js, no build overrides).
2. Add the environment variables above for Production (and Preview if wanted).
3. Production deploys from `main`. Work on a branch, check `npm run lint` and `npm run build`, then merge.

## Domain

In Vercel, add `solutions.dxl.global` under Project → Settings → Domains. Then at GoDaddy, in the DNS records for **dxl.global**, add:

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| CNAME | `solutions` | `cname.vercel-dns.com` | 1 hour |

Vercel issues the SSL certificate automatically once the record resolves.
