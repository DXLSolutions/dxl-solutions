import type { Service, ServiceSlug } from "@/types";

export const services: Service[] = [
  {
    slug: "web",
    index: "01",
    title: "Websites and web apps",
    shortTitle: "Web",
    summary:
      "Company websites, web apps, portals and platforms, designed and engineered by the same team.",
    bullets: [
      "Marketing websites",
      "Web apps and portals",
      "SaaS and platforms",
      "CMS and integrations",
    ],
    exploreLabel: "Explore web",
    headline:
      "Websites that carry the brand and web apps that carry the business.",
    intro:
      "We design and build fast, accessible sites and applications on current technology: marketing sites that load quickly and rank, portals and dashboards people use every day, and platforms that serve many customers from one codebase. You keep the code, the content and the accounts.",
    capabilities: [
      {
        title: "Marketing websites",
        text: "Company, launch and campaign sites on a CMS your team can edit, so you never wait on us to change a headline.",
      },
      {
        title: "Web apps and portals",
        text: "Customer portals, booking flows, internal tools and dashboards, with proper authentication and roles.",
      },
      {
        title: "SaaS and multi-tenant platforms",
        text: "Products with accounts, roles, subscriptions and admin tools, built to serve many customers from one codebase.",
      },
      {
        title: "Integrations",
        text: "CRMs, payment gateways, email tools, analytics and the business APIs you already run on.",
      },
      {
        title: "Performance and SEO",
        text: "Core Web Vitals, technical SEO, structured data and accessibility, built in from the start rather than patched in later.",
      },
      {
        title: "Care and iteration",
        text: "Hosting, monitoring, updates and steady improvements after launch.",
      },
    ],
    deliverables: [
      "Sitemap, user flows and content structure",
      "UI design in Figma with a reusable component library",
      "Responsive build for mobile, tablet and desktop",
      "CMS setup and editor training",
      "Analytics, tag management and conversion tracking",
      "Technical SEO, metadata and structured data",
      "Accessibility review against WCAG 2.2 AA",
      "Launch, hosting setup and handover documentation",
    ],
    process: [
      {
        title: "Discover",
        text: "Goals, audiences, a content audit and technical needs, written up as a scope.",
      },
      {
        title: "Design",
        text: "Wireframes, then high fidelity design and a clickable prototype of the key journeys.",
      },
      {
        title: "Build",
        text: "Weekly releases to a staging link you can click through, reviewed at every step.",
      },
      {
        title: "Launch and grow",
        text: "A go-live checklist, monitoring and an improvement roadmap based on real usage.",
      },
    ],
    stack: [
      {
        group: "Frontend",
        tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Content and commerce",
        tools: ["Sanity", "Contentful", "WordPress", "Shopify"],
      },
      {
        group: "Backend and data",
        tools: ["Node.js", "PostgreSQL", "Supabase", "Stripe"],
      },
      {
        group: "Hosting and analytics",
        tools: ["Vercel", "Cloudflare", "GA4", "Search Console"],
      },
    ],
    faqs: [
      {
        question: "How much does a website cost?",
        answer:
          "We quote after a short call. The price depends on the number of templates, the integrations and how much content we create. We quote against a written scope rather than guessing.",
      },
      {
        question: "How long does it take?",
        answer:
          "A focused marketing site usually takes four to eight weeks from kickoff to launch. Apps and stores vary, and you get a dated plan before any work starts.",
      },
      {
        question: "Can we update the site ourselves?",
        answer:
          "Yes. We set up the right CMS for your team, train the people who will use it and leave written guides behind.",
      },
      {
        question: "Who owns the code and the accounts?",
        answer:
          "You do. Repositories, hosting, domains and analytics are set up in your name or transferred to you at handover.",
      },
      {
        question: "Can you work on our existing site?",
        answer:
          "Yes. We start with a technical and content audit, then recommend whether to improve what you have or rebuild.",
      },
    ],
    ctaHeading: "Planning a new website or web app?",
    metaDescription:
      "Marketing websites, web apps, portals and platforms designed and engineered in house by DXL Solutions. Fast, accessible and yours to own.",
  },
  {
    slug: "apps",
    index: "02",
    title: "Mobile apps",
    shortTitle: "Apps",
    summary:
      "iOS and Android apps people keep on their home screen, from the idea through to store release.",
    bullets: [
      "iOS and Android",
      "Product design",
      "Backend and APIs",
      "Store release",
    ],
    exploreLabel: "Explore apps",
    headline: "Mobile apps that feel native, ship on time and keep improving.",
    intro:
      "We take apps from the first idea to both app stores. Product, design and engineering work as one team, so nothing gets lost in handover, and we keep improving the app after launch.",
    capabilities: [
      {
        title: "Product definition",
        text: "Shaping the idea into a focused first release, with the core journeys and priorities agreed up front.",
      },
      {
        title: "Interface and interaction design",
        text: "Screens that feel native, with motion and edge cases designed and tested with real users before we build.",
      },
      {
        title: "Cross platform and native builds",
        text: "Mostly React Native with Expo, plus Swift or Kotlin when the product needs it.",
      },
      {
        title: "Backend and APIs",
        text: "Authentication, databases, payments, notifications and the admin tools to run it all.",
      },
      {
        title: "Store release",
        text: "Store listings, review submissions, screenshots and release management.",
      },
      {
        title: "Measure and improve",
        text: "Crash reporting, analytics and a steady rhythm of releases after launch.",
      },
    ],
    deliverables: [
      "Product brief and prioritised feature map",
      "User flows, wireframes and an interactive prototype",
      "Complete UI design system for iOS and Android",
      "Production app builds for both stores",
      "Backend, admin panel and API documentation",
      "Analytics, crash reporting and push notifications",
      "Store listings and submission support",
      "Source code, credentials and handover in your name",
    ],
    process: [
      {
        title: "Discover",
        text: "Workshops to define the problem, the users and a first version worth building.",
      },
      {
        title: "Design",
        text: "We prototype the key journeys and test them with people from your target audience.",
      },
      {
        title: "Build",
        text: "Fortnightly builds on your phone through TestFlight and internal testing tracks.",
      },
      {
        title: "Launch and grow",
        text: "Store release, monitoring and a roadmap driven by real usage.",
      },
    ],
    stack: [
      { group: "Mobile", tools: ["React Native", "Expo", "Swift", "Kotlin"] },
      {
        group: "Backend",
        tools: ["Node.js", "Supabase", "Firebase", "PostgreSQL"],
      },
      {
        group: "Product",
        tools: [
          "Figma",
          "TestFlight",
          "Google Play Console",
          "App Store Connect",
        ],
      },
      {
        group: "Quality",
        tools: ["Sentry", "PostHog", "Automated testing", "CI builds"],
      },
    ],
    faqs: [
      {
        question: "How much does an app cost?",
        answer:
          "Every app is quoted after a short call. We usually recommend a discovery phase first, so the quote covers a clearly defined first version.",
      },
      {
        question: "Do you build for iOS and Android at the same time?",
        answer: "Usually, yes, from one React Native codebase.",
      },
      {
        question: "Can you work with our existing backend or team?",
        answer:
          "Yes. We integrate with existing APIs and work alongside in-house teams.",
      },
      {
        question: "Do you handle App Store and Google Play approval?",
        answer:
          "Yes. We prepare and submit builds under your accounts and handle reviewer feedback until the app is live.",
      },
      {
        question: "What happens after launch?",
        answer:
          "A monthly retainer covers fixes, OS updates and new features. You can take the code in house at any time.",
      },
    ],
    ctaHeading: "Have an app idea worth building properly?",
    metaDescription:
      "iOS and Android apps from idea to store release. Product definition, design, React Native builds, backends and ongoing improvement by DXL Solutions.",
  },
  {
    slug: "ecommerce",
    index: "03",
    title: "Ecommerce",
    shortTitle: "Ecommerce",
    summary:
      "Online stores that load fast, convert well and are simple for your team to run.",
    bullets: [
      "Shopify and headless stores",
      "Payments and instalments",
      "Migrations",
      "Store operations",
    ],
    exploreLabel: "Explore ecommerce",
    headline:
      "Online stores built to sell, and simple enough to run every day.",
    intro:
      "We design, build and migrate online stores for brands that sell in Pakistan and abroad. Product pages, checkout, payments, shipping and the admin your team uses daily are planned together, so the store is quick for customers and easy for you.",
    capabilities: [
      {
        title: "Store design and build",
        text: "Shopify and headless storefronts with clean product pages, fast checkout and a mobile experience designed first.",
      },
      {
        title: "Payments and instalments",
        text: "Cards, wallets, cash on delivery and instalment or pay-later plans, set up for the markets you sell in.",
      },
      {
        title: "Migrations",
        text: "Moving from WordPress, WooCommerce or another platform without losing products, customers, orders or search rankings.",
      },
      {
        title: "Shipping and operations",
        text: "Courier integrations, inventory sync, order notifications and the admin tools your team needs.",
      },
      {
        title: "Conversion and SEO",
        text: "Product schema, page speed, search-friendly categories and checkout tests that lift the sales you already get.",
      },
      {
        title: "Care and growth",
        text: "Hosting, monitoring, app and theme updates, and steady improvements based on real orders.",
      },
    ],
    deliverables: [
      "Store structure, catalogue and checkout flow",
      "Storefront design in Figma with a reusable component library",
      "Responsive build for mobile, tablet and desktop",
      "Payment, shipping and tax setup",
      "Product, customer and order migration",
      "Analytics, conversion tracking and ad pixels",
      "Technical SEO and product structured data",
      "Launch, staff training and handover documentation",
    ],
    process: [
      {
        title: "Discover",
        text: "Catalogue, customers, payment and delivery needs, written up as a scope.",
      },
      {
        title: "Design",
        text: "Storefront and checkout designed and prototyped before anything is built.",
      },
      {
        title: "Build",
        text: "Weekly releases to a staging store you can click through and test with real orders.",
      },
      {
        title: "Launch and grow",
        text: "Go-live checklist, monitoring and an improvement roadmap based on sales data.",
      },
    ],
    stack: [
      {
        group: "Platforms",
        tools: ["Shopify", "Headless commerce", "WooCommerce"],
      },
      {
        group: "Frontend",
        tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Payments",
        tools: ["Stripe", "Local gateways", "Cash on delivery"],
      },
      { group: "Measurement", tools: ["GA4", "Meta Pixel", "Search Console"] },
    ],
    faqs: [
      {
        question: "Shopify or a custom store?",
        answer:
          "Most brands are best served by Shopify. We recommend a custom or headless build only when your catalogue, pricing or checkout needs something Shopify cannot do well.",
      },
      {
        question: "Can you move our store from WordPress or WooCommerce?",
        answer:
          "Yes. We plan the migration so products, customers, orders and URLs carry over, and redirects protect your search rankings.",
      },
      {
        question: "Can customers pay in instalments or by cash on delivery?",
        answer:
          "Yes, where the platform and the payment provider support it. We confirm the options for your market during discovery.",
      },
      {
        question: "How much does an online store cost?",
        answer:
          "We quote after a short call, against a written scope. Catalogue size, integrations and custom features decide the price.",
      },
      {
        question: "Who owns the store and the accounts?",
        answer:
          "You do. The store, domain, payment accounts and analytics are set up in your name or transferred to you at handover.",
      },
    ],
    ctaHeading: "Ready to sell online, or to sell better?",
    metaDescription:
      "Shopify and custom online stores, payments, migrations and store operations by DXL Solutions. Fast checkout, simple admin and a store you own.",
  },
  {
    slug: "ai",
    index: "04",
    title: "AI and automation",
    shortTitle: "AI",
    summary:
      "AI assistants, workflow automation and smart features that take repetitive work off your team.",
    bullets: [
      "AI assistants and chatbots",
      "Workflow automation",
      "Search over your documents",
      "AI inside your product",
    ],
    exploreLabel: "Explore AI",
    headline: "AI that does real work for your business, not a demo.",
    intro:
      "We find the repetitive, slow or error-prone work in your business and build AI and automation around it: assistants that answer customers, workflows that move data between your tools, and features that make your product smarter. We start with one clear use case and prove it before scaling.",
    capabilities: [
      {
        title: "AI assistants and chatbots",
        text: "Assistants for support, sales and internal questions on your website, WhatsApp or inside your own tools, with clear limits and a handover to people.",
      },
      {
        title: "Workflow automation",
        text: "Lead capture, follow-ups, reporting, invoicing and approvals connected across the tools you already use.",
      },
      {
        title: "Search over your own documents",
        text: "Ask questions across policies, manuals, contracts and past work, with answers that point back to the source.",
      },
      {
        title: "AI inside your product",
        text: "Summaries, recommendations, classification and document reading built into your web or mobile app.",
      },
      {
        title: "Data and document processing",
        text: "Extracting and checking information from invoices, forms and messages, and turning it into clean records.",
      },
      {
        title: "Evaluation and care",
        text: "Testing answers against real examples, tracking cost and quality, and improving after launch.",
      },
    ],
    deliverables: [
      "Opportunity review and a ranked list of use cases",
      "Working prototype on your real data",
      "Production build with logging and usage limits",
      "Integrations with your CRM, website, WhatsApp or internal tools",
      "Test set and quality report",
      "Admin controls and human handover",
      "Cost estimate for running it each month",
      "Documentation and team training",
    ],
    process: [
      {
        title: "Discover",
        text: "We map your workflows, pick the use case with the clearest payoff and agree how success is measured.",
      },
      {
        title: "Design",
        text: "Flows, guardrails and a prototype tested on real examples before the full build.",
      },
      {
        title: "Build",
        text: "Integration, testing and review in short cycles, with a live link every week.",
      },
      {
        title: "Launch and grow",
        text: "Rollout, monitoring of quality and cost, and improvements from real usage.",
      },
    ],
    stack: [
      { group: "Models", tools: ["Claude", "OpenAI", "Gemini", "Open models"] },
      {
        group: "Data and search",
        tools: ["PostgreSQL", "pgvector", "Supabase"],
      },
      {
        group: "Automation",
        tools: ["n8n", "Zapier", "Make", "WhatsApp Business API"],
      },
      {
        group: "Engineering",
        tools: ["Node.js", "Python", "Next.js", "TypeScript"],
      },
    ],
    faqs: [
      {
        question: "Where do we start?",
        answer:
          "With one use case that has a clear payoff, usually a task your team repeats every week. We build it, measure it and only then widen the scope.",
      },
      {
        question: "Is our data safe?",
        answer:
          "We design around your data from the start: access controls, minimal data sent to model providers, and providers chosen to match your privacy needs. We explain the choices in plain terms before we build.",
      },
      {
        question: "Will the AI give wrong answers?",
        answer:
          "Sometimes, which is why we test against real examples, ground answers in your own documents, set clear limits and hand over to a person when confidence is low.",
      },
      {
        question: "What does it cost to run?",
        answer:
          "We estimate running costs, such as model usage and hosting, before you commit, and add usage limits so there are no surprises.",
      },
      {
        question: "Can you add AI to our existing system?",
        answer:
          "Yes. We connect to your existing website, app, CRM or database rather than asking you to replace them.",
      },
    ],
    ctaHeading: "Have work that AI could take off your plate?",
    metaDescription:
      "AI assistants, workflow automation, document search and AI features for your product by DXL Solutions. Practical AI that saves your team time.",
  },
  {
    slug: "brand",
    index: "05",
    title: "Branding and design",
    shortTitle: "Brand",
    summary:
      "Identities, design systems and guidelines that stay clear wherever they appear.",
    bullets: [
      "Brand strategy",
      "Visual identity",
      "Design systems",
      "Packaging and print",
    ],
    exploreLabel: "Explore brand",
    headline:
      "Brands with a clear idea behind them and the system to carry it.",
    intro:
      "We build brands from the strategy up: what you stand for, how you sound and how you look. Then we turn that into a system, so your website, app, packaging and social channels all feel like one company.",
    capabilities: [
      {
        title: "Brand strategy",
        text: "Positioning, audience, personality and the central idea everything else hangs on.",
      },
      {
        title: "Naming and verbal identity",
        text: "Names, taglines, messaging and a tone of voice your team can actually use.",
      },
      {
        title: "Visual identity",
        text: "Logo, colour, type, imagery and a graphic language that works at every scale.",
      },
      {
        title: "Design systems",
        text: "Figma component libraries that keep your sites and apps consistent as they grow.",
      },
      {
        title: "Packaging and print",
        text: "Packaging, signage, menus and stationery, ready for production.",
      },
      {
        title: "Motion and content templates",
        text: "Logo animation, social templates and decks that make the brand easy to apply.",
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
      {
        title: "Discover",
        text: "Interviews, a market review and a strategy workshop to define the job your brand has to do.",
      },
      {
        title: "Design",
        text: "Several distinct creative routes, then one refined together in real applications.",
      },
      {
        title: "Build",
        text: "The full identity system, guidelines, templates and production-ready artwork.",
      },
      {
        title: "Grow",
        text: "Rollout support across digital, print and social, and help briefing your other suppliers.",
      },
    ],
    stack: [
      {
        group: "Design",
        tools: ["Figma", "Illustrator", "Photoshop", "InDesign"],
      },
      { group: "Motion and 3D", tools: ["After Effects", "Blender", "Lottie"] },
      {
        group: "Delivery",
        tools: ["Brand guidelines", "Asset library", "Print ready files"],
      },
    ],
    faqs: [
      {
        question: "How much does a brand identity cost?",
        answer:
          "Every project is scoped and quoted after a short call. A refresh is a very different scope from a new brand with naming and packaging.",
      },
      {
        question: "How many logo options will we see?",
        answer:
          "A few distinct routes, each shown in real applications, then we refine the chosen one together. The quality of the thinking matters more than the volume.",
      },
      {
        question: "Can you refresh our brand rather than replace it?",
        answer:
          "Yes. Often the best move is to keep what people recognise and fix what is inconsistent or dated.",
      },
      {
        question: "Do we receive the source files?",
        answer:
          "Yes. You get organised source files, exports in every format you need and complete guidelines.",
      },
    ],
    ctaHeading: "Is your brand ready for where you are going?",
    metaDescription:
      "Brand strategy, naming, visual identity, design systems and packaging by DXL Solutions. Brands with a clear idea and the system to carry it.",
  },
  {
    slug: "marketing",
    index: "06",
    title: "Marketing and social",
    shortTitle: "Marketing",
    summary:
      "Content, social and paid media, handled with the same care as the product work.",
    bullets: [
      "Social content",
      "Paid media",
      "Search and SEO",
      "Email and CRM",
    ],
    exploreLabel: "Explore marketing",
    headline: "Marketing that sounds like you and is measured properly.",
    intro:
      "We plan, produce and run marketing that builds the brand and brings in customers, across social, paid, search and email, all tied to analytics you can trust. Strategy and production sit together, so content ships quickly and stays on voice.",
    capabilities: [
      {
        title: "Strategy and planning",
        text: "Audience, positioning, channels and a content calendar tied to what the business needs each quarter.",
      },
      {
        title: "Social content",
        text: "Short form video, carousels, stills and copy, produced in house and shaped for each platform.",
      },
      {
        title: "Paid media",
        text: "Meta, Google, TikTok and LinkedIn campaigns with clean structure, creative testing and weekly optimisation.",
      },
      {
        title: "Search and SEO",
        text: "Keyword research, on-page fixes and content that answers what your customers actually search for.",
      },
      {
        title: "Email and CRM",
        text: "Welcome journeys, newsletters and lifecycle flows that bring customers back.",
      },
      {
        title: "Measurement",
        text: "Tracking set up correctly, clear dashboards and honest monthly reporting.",
      },
    ],
    deliverables: [
      "Strategy and channel plan",
      "Monthly content calendar",
      "Social posts, reels and campaign creative",
      "Paid campaign setup and management",
      "Campaign landing pages",
      "SEO audit and content plan",
      "Email templates and automated journeys",
      "Analytics dashboards and monthly reports",
    ],
    process: [
      {
        title: "Discover",
        text: "An audit of your channels, competitors and data, turned into goals and a plan.",
      },
      {
        title: "Design",
        text: "Creative direction, content pillars, templates and tone of voice.",
      },
      {
        title: "Build",
        text: "Production, scheduling and launch, with tracking live before any money is spent.",
      },
      {
        title: "Grow",
        text: "Weekly optimisation, monthly reviews and a plan led by the data.",
      },
    ],
    stack: [
      {
        group: "Paid media",
        tools: ["Meta Ads", "Google Ads", "TikTok Ads", "LinkedIn Ads"],
      },
      {
        group: "Measurement",
        tools: ["GA4", "Google Tag Manager", "Looker Studio", "Search Console"],
      },
      { group: "Email and CRM", tools: ["Klaviyo", "Mailchimp", "HubSpot"] },
      {
        group: "Production",
        tools: ["Premiere Pro", "After Effects", "CapCut", "Figma"],
      },
    ],
    faqs: [
      {
        question: "How much does a marketing retainer cost?",
        answer:
          "Every engagement is quoted after a short call, based on the channels, the volume of content and whether we manage paid media.",
      },
      {
        question: "Is ad spend included?",
        answer:
          "No. You pay the platforms directly, so you keep full visibility and control of your spend.",
      },
      {
        question: "Which markets do you cover?",
        answer:
          "The UK, the Gulf, the US and Pakistan, with creative and language adapted for each market.",
      },
      {
        question: "Do you produce content or just schedule it?",
        answer:
          "We produce it. Design, motion, copy and editing happen in house, and we coordinate shoots when they are needed.",
      },
      {
        question: "How do you report?",
        answer:
          "A live dashboard plus a written monthly review of what we did, what we learned and what changes next.",
      },
    ],
    ctaHeading: "Ready for marketing that is measured properly?",
    metaDescription:
      "Social content, paid media, SEO and email planned, produced and measured in house by DXL Solutions for the UK, the Gulf, the US and Pakistan.",
  },
];

export const serviceSlugs: ServiceSlug[] = services.map(
  (service) => service.slug,
);

export const getService = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug);
};
