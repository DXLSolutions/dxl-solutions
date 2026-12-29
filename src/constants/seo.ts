import type { PageSeo } from "@/types";

import { getService } from "@/constants/services";

/* True once the Ecommerce and AI services are on the site (PR #12), so the copy is right whichever PR merges first. */
export const hasEcommerceAndAi = Boolean(
  getService("ecommerce") && getService("ai"),
);

/*
 * Search title and keywords for each page. Every keyword has to be backed by words that are really on
 * the page; `npm run check:seo` fails when one is not. A page without an entry uses its own title.
 */
export const pageSeo: Record<string, PageSeo> = {
  "/": {
    title: hasEcommerceAndAi
      ? "DXL Solutions: IT solutions agency in Karachi"
      : "DXL Solutions: websites, apps and branding in Karachi",
    description: hasEcommerceAndAi
      ? "An IT solutions agency in Karachi building websites, mobile apps, online stores, AI and brands for companies in the UK, the Gulf, the US and Pakistan."
      : "A senior team in Karachi building websites, mobile apps and brands, with marketing to grow them, for companies in the UK, the Gulf, the US and Pakistan.",
    keywords: [
      "DXL Solutions",
      ...(hasEcommerceAndAi
        ? ["IT solutions", "ecommerce", "AI and automation"]
        : []),
      "websites and web apps",
      "mobile apps",
      "iOS and Android apps",
      "branding and design",
      "marketing and social",
      "Karachi",
      "Pakistan",
      "UK",
      "Gulf",
    ],
  },
  "/services": {
    title: hasEcommerceAndAi
      ? "Web, app, ecommerce, AI and brand services - DXL Solutions"
      : "Web, app, branding and marketing services - DXL Solutions",
    keywords: [
      ...(hasEcommerceAndAi
        ? ["IT solutions", "ecommerce", "AI and automation"]
        : ["web services"]),
      "websites and web apps",
      "mobile apps",
      "branding and design",
      "marketing and social",
      "paid media",
      "monthly retainers",
      "fixed scope projects",
      "Karachi",
    ],
  },
  "/services/web": {
    title: "Website and web app development - DXL Solutions",
    keywords: [
      "marketing websites",
      "web apps",
      "customer portals",
      "internal tools",
      "integrations",
      "CMS",
      "technical SEO",
      "Core Web Vitals",
      "Next.js",
    ],
  },
  "/services/apps": {
    title: "iOS and Android app development - DXL Solutions",
    keywords: [
      "mobile apps",
      "iOS apps",
      "Android apps",
      "React Native",
      "Expo",
      "Swift",
      "Kotlin",
      "app design",
      "backend and APIs",
      "App Store release",
    ],
  },
  "/services/ecommerce": {
    title: "Ecommerce and Shopify stores - DXL Solutions",
    keywords: [
      "ecommerce",
      "online stores",
      "Shopify",
      "headless storefronts",
      "WooCommerce",
      "store migration",
      "checkout",
      "payments and instalments",
      "cash on delivery",
    ],
  },
  "/services/ai": {
    title: "AI assistants and workflow automation - DXL Solutions",
    keywords: [
      "AI and automation",
      "AI assistants",
      "chatbots",
      "workflow automation",
      "document processing",
      "WhatsApp",
      "CRM",
      "n8n",
    ],
  },
  "/services/marketing": {
    title: "Social media, paid media and SEO - DXL Solutions",
    keywords: [
      "marketing and social",
      "social content",
      "paid media",
      "SEO",
      "keyword research",
      "Google Ads",
      "Meta Ads",
      "TikTok Ads",
      "LinkedIn Ads",
      "email and CRM",
    ],
  },
  "/services/brand": {
    title: "Brand identity and design systems - DXL Solutions",
    keywords: [
      "brand strategy",
      "brand identity",
      "visual identity",
      "logo",
      "naming",
      "design systems",
      "brand guidelines",
      "packaging and print",
    ],
  },
  "/work": {
    title: "Our work: websites, apps and brands - DXL Solutions",
    description:
      "Client work by DXL Solutions: websites for Kartz.pk, Lanka Coffee and Axelerate, the PGBX gold and silver app, and brand identities such as Mandarin Kitchen.",
    keywords: [
      "websites",
      "apps",
      "brand identities",
      "social media",
      "Shopify store",
      "DXL Academy",
      "Kartz.pk",
      "Lanka Coffee",
      "Mandarin Kitchen",
      "Axelerate Engineering",
      "Breakout Pakistan",
      "PGBX",
    ],
  },
  "/about": {
    title: "About our team in Karachi - DXL Solutions",
    keywords: [
      "DXL Solutions",
      "creative and technology team",
      "Karachi",
      "Pakistan",
      "UK",
      "Gulf",
      "US",
      "fixed scope projects",
      "monthly retainers",
    ],
  },
  "/contact": {
    title: "Contact us to start a project - DXL Solutions",
    description:
      "Tell DXL Solutions what you are building. Send a brief, email info@dxl.global or message us on WhatsApp. We quote every project after a short call.",
    keywords: [
      "contact DXL Solutions",
      "project brief",
      "WhatsApp",
      "email",
      "quote",
      "Karachi, Pakistan",
    ],
  },
  "/privacy": {
    title: "Privacy - DXL Solutions",
    keywords: ["DXL Solutions", "privacy", "personal data"],
  },
};
