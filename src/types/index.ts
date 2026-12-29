import type { ReactNode } from "react";

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  tagline: string;
  placeholder: string;
  url: string;
  ogImage?: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  location: string;
  coordinates: string;
  geo: { latitude: number; longitude: number };
  links?: {
    twitter?: string;
    github?: string;
  };
};

export type LayoutProps = {
  children: ReactNode;
};

export type SeoProps = {
  title?: string;
  description?: string;
  ogImage?: string;
  /* Extra schema.org nodes for this page, added to the ones every page gets. */
  schema?: SchemaNode[];
};

export type SchemaNode = Record<string, unknown>;

export type PageSeo = {
  title: string;
  description?: string;
  keywords: string[];
};

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceSlug =
  "web" | "apps" | "ecommerce" | "ai" | "brand" | "marketing";

type Capability = {
  title: string;
  text: string;
};

export type ProcessStep = {
  title: string;
  text: string;
};

type StackGroup = {
  group: string;
  tools: string[];
};

export type Faq = {
  question: string;
  answer: string;
};
export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  bullets: string[];
  exploreLabel: string;
  headline: string;
  intro: string;
  capabilities: Capability[];
  deliverables: string[];
  process: ProcessStep[];
  stack: StackGroup[];
  faqs: Faq[];
  ctaHeading: string;
  metaDescription: string;
};

export type WorkStudySlug =
  | "dxl-academy"
  | "kartz"
  | "lanka-coffee"
  | "mandarin-kitchen"
  | "axelerate"
  | "breakout"
  | "pgbx";

export type WorkSwatch = {
  name: string;
  hex: string;
};

export type WorkPhoto = {
  src: string;
  alt: string;
  position?: string;
};

export type WorkStudy = {
  slug: WorkStudySlug;
  index: string;
  name: string;
  sector: string;
  location: string;
  brief: string;
  challenge: string;
  approach: string[];
  scope: string[];
  services: ServiceSlug[];
  photo: WorkPhoto;
  /* Optional card cover of real screens, desktop with a phone in front, shown instead of the photo. `aspect` is the desktop capture's width over height when it is not 1440 by 900. */
  cover?: { desktop: string; mobile: string; domain: string; aspect?: string };
  /* A mobile app shows three phone screens on its cards instead of a photo or a website cover (375 by 812 captures), with its logo mark floating in front. */
  screens?: { left: string; front: string; right: string; mark?: string };
  palette: WorkSwatch[];
  live?: LiveDetails;
};
/* Present only on real, shipped client work. Concept studies leave it out. */
type LiveDetails = {
  client: string;
  /* Leave year out when the client has not published one. */
  year?: string;
  /* A website project links to the live site; a brand identity leaves url and domain out and sets status. */
  url?: string;
  domain?: string;
  status?: string;
};

export type Founder = {
  name: string;
  role: string;
  photo: WorkPhoto;
};

export type Reason = {
  title: string;
  text: string;
};

export type EngagementModel = {
  title: string;
  text: string;
  points: string[];
};

export type CityClock = {
  city: string;
  code: string;
  timeZone: string;
};

/* The four ways the work page sorts projects. */
export type Discipline = "web" | "apps" | "brand" | "social";

type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/* A project shown as a card that opens into a gallery. */
export type CaseStudy = {
  slug: string;
  name: string;
  type: string;
  year: string;
  /* The first is the one the project is grouped under. */
  disciplines: Discipline[];
  context: string;
  brief: string;
  made: string[];
  cover: CaseImage;
  images: CaseImage[];
};

/* One row of the index at the top of the work page. */
export type DirectoryEntry = {
  slug: string;
  name: string;
  type: string;
  href: string;
  featured: boolean;
  context: string;
  disciplines: Discipline[];
  year: string;
  thumb: string;
  /* Which part of a wide picture the small thumbnail keeps, when it is not the top middle. */
  thumbPosition?: string;
};
