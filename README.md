# DXL Solutions

Marketing site for DXL Solutions, served at solutions.dxl.global. Next.js 16 (pages router), React 19, Tailwind 4, Motion, Lenis.

    npm ci
    npm run dev      # local
    npm run build    # production build

Deploys to Vercel from `main`.

## Contact form
`/api/inquiry` emails each enquiry through Gmail and can also append it to a Google Sheet. The settings are listed in `.env.example` and live in Vercel's environment variables. Until they are set, the form tells visitors to email info@dxl.global instead.
