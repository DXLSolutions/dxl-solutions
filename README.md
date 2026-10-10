# DXL Solutions

Marketing site for **DXL Solutions**, the creative and technology arm of DXL (Dewan × Lakhmir), Karachi. Websites and web apps, mobile apps, marketing and social, branding and design for companies in the UK, the Gulf, the US and Pakistan.

Live at: https://solutions.dxl.global

## Stack

Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, Framer Motion, lucide-react. General Sans is self hosted in `src/fonts/`, and the DXL Vertex mark lives in `src/components/brand/`. Every page except `/api/enquiry` is prerendered as static HTML.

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
| `src/lib/enquiry.ts` | Form options shared by the form and the API. |
| `src/app/api/enquiry/route.ts` | Enquiry endpoint: validation, honeypot, time to submit check, rate limit, then webhook and/or email. |
| `src/components/mockups/` | Code drawn CSS/SVG mockups for concept work. No external images. |
| `next.config.ts` | Security headers and CSP. |

## Environment variables

Copy `.env.example` to `.env.local` for local work and set the same keys in Vercel for production.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL. Defaults to `https://solutions.dxl.global`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | Digits only, international format. When unset, every WhatsApp button is hidden. Build time value: redeploy after changing. |
| `LEADS_WEBHOOK_URL` | One of the two routes | Enquiries are POSTed here as JSON with `source: "dxl-solutions"`. For the DXL Hub use `https://<hub>/api/leads`. |
| `LEADS_WEBHOOK_SECRET` | With the webhook | Sent as `x-webhook-secret` and as `Authorization: Bearer <secret>`. For the Hub, set it equal to the Hub's `LEADS_WEBHOOK_TOKEN`. |
| `RESEND_API_KEY` | One of the two routes | Resend API key for email notifications. |
| `ENQUIRY_TO` | With Resend | Recipient(s), comma separated. |
| `RESEND_FROM_EMAIL` | No | Verified sender, for example `DXL Solutions <solutions@dxl.global>`. Defaults to Resend's onboarding sender. |

If neither route is configured, the form shows a friendly "not connected yet, please email us" message instead of pretending to succeed. An enquiry counts as delivered if either route accepts it.

Webhook payload (same core fields as dxl.academy's interest form, so the Hub stores it unchanged; extra fields land in the Hub's `raw` column):

```json
{
  "name": "…", "email": "…", "phone": "…",
  "track": "solutions: web, brand",
  "message": "Company: …\nServices: …\nBudget: …\nTimeline: …\n\n<message>",
  "source": "dxl-solutions", "submittedAt": "ISO date",
  "company": "…", "services": ["web", "brand"], "budget": "5k-15k", "timeline": "asap",
  "enquiry": "<message>", "page": "/contact", "utm": { "utm_source": "…" }
}
```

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
