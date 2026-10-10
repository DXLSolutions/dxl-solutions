# solutions.dxl.global

Marketing site for DXL Solutions, the creative and technology agency arm of DXL (Dewan × Lakhmir), Karachi. Sister brand to dxl.academy: same Vertex mark and General Sans, brighter and bolder look. See README.md for structure, env vars and deploy.

## Stack
- Next.js 16 App Router, React 19, Tailwind 4, Framer Motion (`m.*` components inside `LazyMotion strict`).
- This Next.js has breaking changes from older versions. Read the relevant guide in `node_modules/next/dist/docs/` before writing code (async `params`, `PageProps<"/route">`, `proxy.ts` instead of middleware).
- Tokens live in `src/app/globals.css`: ink #07070c, paper #f5f6fb, electric #2056ab, signal #4d7cff, ember #ff6a3d. Ember is the ONE warm accent: use it sparingly (live dot, concept badge, errors), never for large fills.
- Contact details only in `src/lib/site.ts`. Never hard code the email elsewhere.
- `vertex-path.ts` holds the mark path so server code (OG image, icons) can import it; do not import constants from `"use client"` files into server code.

## Copy rules (strict)
- No dashes in visible copy: no em dashes, en dashes or hyphens used as dashes. Use commas, colons or full stops. Prefer open compounds ("fixed scope", "self initiated").
- No prices anywhere. Use: "Every project is scoped and quoted after a short call." Client budget ranges in the contact form (USD and PKR) are the only figures allowed.
- No invented stats, client names, logos, testimonials, awards or "trusted by" claims. No "first", no superlatives that cannot be backed.
- Concept work must always be labelled "Concept project" and must never claim real clients, results, metrics or testimonials.
- Confident, precise, senior tone. British and Pakistani English spelling (colour, organisation, optimise).
- Do not mention crypto, trading, the academy, investments, BankIslami, aik, PVARA or any partner names.
- No team names or headcounts.
- Footer reads: "DXL Solutions, part of DXL. Karachi, Pakistan." plus email, privacy link and © year.
- Lead with international (UK, Gulf, US), with a clear Pakistan line: based in Karachi, working worldwide.

## Before merging
- `npm run lint` and `npm run build` pass with zero errors.
- Check layouts at 390px and 1280px, no horizontal overflow, reduced motion respected.
- Never commit `.env*` (only `.env.example`).
