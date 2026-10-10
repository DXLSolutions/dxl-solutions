export type ServiceSlug = "web" | "apps" | "marketing" | "brand";

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  /** One line used on cards. */
  summary: string;
  /** Large statement at the top of the service page. */
  headline: string;
  intro: string;
  highlights: string[];
  whatWeDo: { title: string; body: string }[];
  deliverables: string[];
  process: { title: string; body: string }[];
  stack: { group: string; items: string[] }[];
  faq: { q: string; a: string }[];
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "web",
    title: "Websites and web apps",
    short: "Web",
    summary: "Marketing sites, platforms and online stores, designed and engineered by the same team.",
    headline: "Websites that carry the brand and web apps that carry the business.",
    intro:
      "We design and build fast, accessible websites and web applications on a modern stack. Marketing sites that load instantly and rank, portals and dashboards your team relies on daily, and online stores that make buying simple. You own the code, the content and the accounts.",
    highlights: ["Marketing websites", "Web apps and portals", "Online stores", "CMS and integrations"],
    whatWeDo: [
      {
        title: "Marketing websites",
        body: "Company sites, launch pages and campaign microsites with a CMS your team can edit without calling us.",
      },
      {
        title: "Web apps and portals",
        body: "Customer portals, booking flows, internal tools and dashboards, built with proper authentication and roles.",
      },
      {
        title: "Online stores",
        body: "Shopify and headless storefronts with clean product pages, fast checkout and local payment options where needed.",
      },
      {
        title: "Integrations",
        body: "CRMs, payment gateways, email platforms, analytics and the APIs your business already runs on.",
      },
      {
        title: "Performance and SEO",
        body: "Core Web Vitals, technical SEO, structured data and accessibility built in from the outset, not patched later.",
      },
      {
        title: "Care and iteration",
        body: "Hosting, monitoring, updates and a steady stream of improvements once the site is live.",
      },
    ],
    deliverables: [
      "Sitemap, user flows and content structure",
      "UI design in Figma with a reusable component library",
      "Responsive build for mobile, tablet and desktop",
      "CMS setup with editor training",
      "Analytics, tag management and conversion tracking",
      "Technical SEO, metadata and structured data",
      "Accessibility review against WCAG 2.2 AA",
      "Launch, hosting setup and handover documentation",
    ],
    process: [
      { title: "Discover", body: "Goals, audiences, content audit and technical requirements, written up as a clear scope." },
      { title: "Design", body: "Wireframes, then high fidelity design and a clickable prototype for key journeys." },
      { title: "Build", body: "Weekly releases to a staging link you can click through, with review at every step." },
      { title: "Launch and grow", body: "Go live checklist, monitoring and a roadmap of improvements based on real usage." },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { group: "Content and commerce", items: ["Sanity", "Contentful", "WordPress", "Shopify"] },
      { group: "Backend and data", items: ["Node.js", "PostgreSQL", "Supabase", "Stripe"] },
      { group: "Hosting and analytics", items: ["Vercel", "Cloudflare", "GA4", "Search Console"] },
    ],
    faq: [
      {
        q: "How much does a website cost?",
        a: "Every project is scoped and quoted after a short call. Cost depends on the number of templates, integrations and how much content we create for you, so we prefer to quote against a written scope rather than guess.",
      },
      {
        q: "How long does a typical build take?",
        a: "A focused marketing site usually takes four to eight weeks from kickoff to launch. Web apps and stores vary with scope, and we give you a dated plan before any work begins.",
      },
      {
        q: "Will we be able to update the site ourselves?",
        a: "Yes. We set up a CMS that suits your team, train the people who will use it and leave written guides behind.",
      },
      {
        q: "Who owns the code and accounts?",
        a: "You do. Repositories, hosting, domains and analytics are set up in your name or transferred to you at handover.",
      },
      {
        q: "Can you take over or redesign an existing site?",
        a: "Yes. We start with a technical and content audit, then recommend whether to improve what you have or rebuild.",
      },
    ],
    metaDescription:
      "Websites and web apps designed and engineered in Karachi for companies in the UK, the Gulf, the US and Pakistan. Next.js, headless CMS, online stores and integrations.",
  },
  {
    slug: "apps",
    title: "Mobile apps",
    short: "Apps",
    summary: "iOS and Android apps people keep on their home screen, from the idea through to store release.",
    headline: "Mobile apps that feel native, ship on time and keep improving.",
    intro:
      "We take apps from a rough idea to the App Store and Google Play. Product thinking, interface design and engineering sit in one team, so decisions are made quickly and nothing is lost in handover. After launch we stay on to measure, fix and improve.",
    highlights: ["iOS and Android", "Product design", "Backend and APIs", "Store release"],
    whatWeDo: [
      {
        title: "Product definition",
        body: "We turn the idea into a focused version one: core journeys, priorities and what can wait.",
      },
      {
        title: "Interface and interaction design",
        body: "Native feeling screens, motion and states for every edge case, tested with real people before build.",
      },
      {
        title: "Cross platform and native builds",
        body: "React Native with Expo for most products, Swift or Kotlin where the product needs it.",
      },
      {
        title: "Backend and APIs",
        body: "Authentication, databases, payments, notifications and admin tools that the app depends on.",
      },
      {
        title: "Store release",
        body: "App Store and Google Play listings, review submissions, screenshots and release management.",
      },
      {
        title: "Measure and improve",
        body: "Crash reporting, product analytics and a regular release rhythm after launch.",
      },
    ],
    deliverables: [
      "Product brief and prioritised feature map",
      "User flows, wireframes and interactive prototype",
      "Complete UI design system for iOS and Android",
      "Production app builds for both stores",
      "Backend, admin panel and API documentation",
      "Analytics, crash reporting and push notifications",
      "Store listings and submission support",
      "Source code, credentials and handover in your name",
    ],
    process: [
      { title: "Discover", body: "Workshops to define the problem, the users and a version one worth building." },
      { title: "Design", body: "Prototype the key journeys and test them with people who match your audience." },
      { title: "Build", body: "Fortnightly builds on your phone through TestFlight and internal testing tracks." },
      { title: "Launch and grow", body: "Store release, monitoring and a roadmap shaped by how people actually use the app." },
    ],
    stack: [
      { group: "Mobile", items: ["React Native", "Expo", "Swift", "Kotlin"] },
      { group: "Backend", items: ["Node.js", "Supabase", "Firebase", "PostgreSQL"] },
      { group: "Product", items: ["Figma", "TestFlight", "Google Play Console", "App Store Connect"] },
      { group: "Quality", items: ["Sentry", "PostHog", "Automated testing", "CI builds"] },
    ],
    faq: [
      {
        q: "How much does an app cost?",
        a: "Every project is scoped and quoted after a short call. We usually recommend a short discovery phase so the quote is based on a defined version one, not a wish list.",
      },
      {
        q: "Do you build for iOS and Android at the same time?",
        a: "Usually, yes. A single React Native codebase serves both platforms for most products, which keeps cost and timelines sensible without compromising the experience.",
      },
      {
        q: "Can you work with our existing backend or team?",
        a: "Yes. We regularly plug into existing APIs and work alongside in house developers, product owners and designers.",
      },
      {
        q: "Do you handle App Store and Google Play approval?",
        a: "We prepare the listings and builds, submit them under your developer accounts and handle reviewer feedback until the app is live.",
      },
      {
        q: "What happens after launch?",
        a: "Apps need regular care, so we offer a monthly retainer for fixes, operating system updates and new features. You can also take the code in house at any point.",
      },
    ],
    metaDescription:
      "iOS and Android app design and development from Karachi for companies worldwide. Product definition, React Native and native builds, backend and store release.",
  },
  {
    slug: "marketing",
    title: "Marketing and social",
    short: "Marketing",
    summary: "Content, social and paid media run with the same care we put into the product.",
    headline: "Marketing that sounds like you and is measured properly.",
    intro:
      "We plan, make and run marketing that builds a brand and brings in customers. Social content, paid campaigns, search and email, all connected to analytics you can trust. Strategy and production sit together, so ideas reach the feed quickly and in the right voice.",
    highlights: ["Social content", "Paid media", "Search and SEO", "Email and CRM"],
    whatWeDo: [
      {
        title: "Strategy and planning",
        body: "Audience, positioning, channels and a content calendar tied to what the business needs this quarter.",
      },
      {
        title: "Social content",
        body: "Short form video, carousels, stills and copy, produced in house and adapted for each platform.",
      },
      {
        title: "Paid media",
        body: "Meta, Google, TikTok and LinkedIn campaigns with clear structures, creative testing and weekly optimisation.",
      },
      {
        title: "Search and SEO",
        body: "Keyword research, on page improvements and content that answers what your customers are actually searching for.",
      },
      {
        title: "Email and CRM",
        body: "Welcome journeys, newsletters and lifecycle flows that turn interest into repeat business.",
      },
      {
        title: "Measurement",
        body: "Tracking set up correctly, dashboards that make sense and honest monthly reporting.",
      },
    ],
    deliverables: [
      "Marketing strategy and channel plan",
      "Monthly content calendar",
      "Social posts, reels and campaign creative",
      "Paid campaign setup and management",
      "Landing pages built for campaigns",
      "SEO audit and content plan",
      "Email templates and automated journeys",
      "Analytics dashboards and monthly reports",
    ],
    process: [
      { title: "Discover", body: "Audit of your channels, competitors and data, followed by clear goals and a plan." },
      { title: "Design", body: "Creative direction, content pillars, templates and the tone of voice for every channel." },
      { title: "Build", body: "Production, scheduling and campaign launch with tracking in place before money is spent." },
      { title: "Grow", body: "Weekly optimisation, monthly reviews and a plan that adapts to what the data shows." },
    ],
    stack: [
      { group: "Paid media", items: ["Meta Ads", "Google Ads", "TikTok Ads", "LinkedIn Ads"] },
      { group: "Measurement", items: ["GA4", "Google Tag Manager", "Looker Studio", "Search Console"] },
      { group: "Email and CRM", items: ["Klaviyo", "Mailchimp", "HubSpot"] },
      { group: "Production", items: ["Premiere Pro", "After Effects", "CapCut", "Figma"] },
    ],
    faq: [
      {
        q: "How much does a marketing retainer cost?",
        a: "Every engagement is scoped and quoted after a short call. Retainers are shaped around the channels, the volume of content and whether we manage paid media for you.",
      },
      {
        q: "Is ad spend included?",
        a: "No. Ad spend is paid directly by you to each platform, so you keep full visibility and control of the budget.",
      },
      {
        q: "Which markets do you run campaigns in?",
        a: "We plan and run campaigns for audiences in the UK, the Gulf, the US and Pakistan, adapting creative and language to each market.",
      },
      {
        q: "Do you produce the content or just schedule it?",
        a: "We produce it. Design, motion, copy and editing are done in house, and we coordinate shoots when original footage is needed.",
      },
      {
        q: "How do you report on results?",
        a: "You get a live dashboard and a written monthly review covering what we did, what we learned and what we will change next.",
      },
    ],
    metaDescription:
      "Social content, paid media, SEO and email marketing run from Karachi for brands in the UK, the Gulf, the US and Pakistan.",
  },
  {
    slug: "brand",
    title: "Branding and design",
    short: "Brand",
    summary: "Identities, design systems and guidelines with the clarity to work everywhere they appear.",
    headline: "Brands with a clear idea behind them and the system to carry it.",
    intro:
      "We build brands from the strategy up: what you stand for, how you sound and how you look. Then we turn it into a working system, so your website, app, packaging and social feed all feel like the same company.",
    highlights: ["Brand strategy", "Visual identity", "Design systems", "Packaging and print"],
    whatWeDo: [
      {
        title: "Brand strategy",
        body: "Positioning, audience, personality and the core idea everything else hangs from.",
      },
      {
        title: "Naming and verbal identity",
        body: "Names, taglines, messaging and a tone of voice your team can actually write in.",
      },
      {
        title: "Visual identity",
        body: "Logo, colour, typography, imagery and graphic language, designed to work at every size.",
      },
      {
        title: "Design systems",
        body: "Component libraries in Figma that keep websites and apps consistent as they grow.",
      },
      {
        title: "Packaging and print",
        body: "Packaging, signage, menus and stationery, prepared properly for production.",
      },
      {
        title: "Motion and content templates",
        body: "Logo animation, social templates and presentation decks that make the brand easy to use.",
      },
    ],
    deliverables: [
      "Brand strategy and positioning document",
      "Logo suite and usage rules",
      "Colour, typography and graphic language",
      "Tone of voice and messaging guide",
      "Brand guidelines document",
      "Social and presentation templates",
      "Packaging, signage or print artwork",
      "Organised source files and asset library",
    ],
    process: [
      { title: "Discover", body: "Interviews, market review and a strategy workshop to agree what the brand must do." },
      { title: "Design", body: "Distinct creative routes, then one direction refined in real applications." },
      { title: "Build", body: "The full identity system, guidelines, templates and production ready artwork." },
      { title: "Grow", body: "Rollout support across digital, print and social, and help briefing other suppliers." },
    ],
    stack: [
      { group: "Design", items: ["Figma", "Illustrator", "Photoshop", "InDesign"] },
      { group: "Motion and 3D", items: ["After Effects", "Blender", "Lottie"] },
      { group: "Delivery", items: ["Brand guidelines", "Asset library", "Print ready files"] },
    ],
    faq: [
      {
        q: "How much does a brand identity cost?",
        a: "Every project is scoped and quoted after a short call. A refresh of an existing identity is a very different scope from a new brand with naming and packaging.",
      },
      {
        q: "How many logo options will we see?",
        a: "We present a small number of distinct creative routes, each shown in real applications, then refine the chosen one together. Quality of thinking matters more than volume.",
      },
      {
        q: "Can you refresh our brand rather than replace it?",
        a: "Yes. Often the right answer is to keep what people already recognise and fix what is inconsistent or dated.",
      },
      {
        q: "Do we receive the source files?",
        a: "Yes. You receive organised source files, exports in every format you need and full guidelines.",
      },
    ],
    metaDescription:
      "Brand strategy, visual identity, design systems and packaging designed in Karachi for companies in the UK, the Gulf, the US and Pakistan.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
