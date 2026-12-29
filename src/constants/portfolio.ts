import type { CaseStudy, Discipline, DirectoryEntry } from "@/types";

import { liveProjects } from "@/constants/work";

/*
 * The disciplines the work page filters by, and every project in one list.
 * Featured studies (constants/work.ts) have their own long sections on the page; the case studies below
 * are cards that open into a gallery. Images live in public/images/work/<slug>/.
 */
export const disciplines: { key: Discipline; label: string }[] = [
  { key: "web", label: "Websites" },
  { key: "apps", label: "App development" },
  { key: "brand", label: "Brand identity" },
  { key: "social", label: "Social media" },
];

export const disciplineLabel = (key: Discipline): string =>
  disciplines.find((item) => item.key === key)?.label ?? key;

export const caseStudies: CaseStudy[] = [
  {
    slug: "archives",
    name: "Archives",
    type: "Concert",
    year: "2026",
    disciplines: ["social", "brand"],
    context:
      "Artist posters and ticket drops for a sold out night of live music.",
    brief:
      "Archives brought Alymdr, Mudabbir Azeez and Hasan Raheem to DHA Creek Club for one night, hosted by Ahmed Godil. We gave each artist a poster in one editorial serif and grainy black and white, then ran the ticket campaign to sell out.",
    made: [
      "Event identity",
      "Artist posters",
      "Host announcement",
      "Ticket drop posts",
    ],
    cover: {
      src: "/images/work/archives/08.webp",
      width: 1200,
      height: 1500,
      alt: "Archives, concert",
    },
    images: [
      {
        src: "/images/work/archives/01.webp",
        width: 1080,
        height: 1350,
        alt: "Archives, image 1 of 8",
      },
      {
        src: "/images/work/archives/02.webp",
        width: 1080,
        height: 1350,
        alt: "Archives, image 2 of 8",
      },
      {
        src: "/images/work/archives/03.webp",
        width: 1080,
        height: 1350,
        alt: "Archives, image 3 of 8",
      },
      {
        src: "/images/work/archives/04.webp",
        width: 1200,
        height: 1500,
        alt: "Archives, image 4 of 8",
      },
      {
        src: "/images/work/archives/05.webp",
        width: 1080,
        height: 1080,
        alt: "Archives, image 5 of 8",
      },
      {
        src: "/images/work/archives/06.webp",
        width: 1080,
        height: 1350,
        alt: "Archives, image 6 of 8",
      },
      {
        src: "/images/work/archives/07.webp",
        width: 1600,
        height: 1603,
        alt: "Archives, image 7 of 8",
      },
      {
        src: "/images/work/archives/08.webp",
        width: 1200,
        height: 1500,
        alt: "Archives, image 8 of 8",
      },
    ],
  },
  {
    slug: "burger-cult",
    name: "Burger Cult",
    type: "Cloud kitchen",
    year: "2025",
    disciplines: ["brand", "social"],
    context: "Blackletter, blue and red for a smash burger cloud kitchen.",
    brief:
      "A cloud kitchen has no shopfront, so the brand has to live on the foil, the bag and the feed. Burger Cult gets a gothic wordmark, a patterned wrap and a menu that reads like a zine.",
    made: [
      "Logo",
      "Burger foil",
      "Stickers",
      "Apron",
      "Menu",
      "Social posts",
      "A3 poster",
    ],
    cover: {
      src: "/images/work/burger-cult/04.webp",
      width: 1080,
      height: 1350,
      alt: "Burger Cult, cloud kitchen",
    },
    images: [
      {
        src: "/images/work/burger-cult/01.webp",
        width: 1600,
        height: 2000,
        alt: "Burger Cult, image 1 of 7",
      },
      {
        src: "/images/work/burger-cult/02.webp",
        width: 1080,
        height: 1350,
        alt: "Burger Cult, image 2 of 7",
      },
      {
        src: "/images/work/burger-cult/03.webp",
        width: 1080,
        height: 1350,
        alt: "Burger Cult, image 3 of 7",
      },
      {
        src: "/images/work/burger-cult/04.webp",
        width: 1080,
        height: 1350,
        alt: "Burger Cult, image 4 of 7",
      },
      {
        src: "/images/work/burger-cult/05.webp",
        width: 1600,
        height: 2400,
        alt: "Burger Cult, image 5 of 7",
      },
      {
        src: "/images/work/burger-cult/06.webp",
        width: 1200,
        height: 1500,
        alt: "Burger Cult, image 6 of 7",
      },
      {
        src: "/images/work/burger-cult/07.webp",
        width: 1200,
        height: 1500,
        alt: "Burger Cult, image 7 of 7",
      },
    ],
  },
  {
    slug: "locate",
    name: "Locate",
    type: "Pop up bazaar",
    year: "2025",
    disciplines: ["brand"],
    context: "An Urdu led identity for a weekend pop up bazaar.",
    brief:
      "Locate brings small brands together for a weekend. The identity pairs Urdu lettering with flower marks, carried onto tote bags, team tags and entry wristbands.",
    made: ["Logo", "Tote bag", "Team tags", "Wristbands", "Announcement post"],
    cover: {
      src: "/images/work/locate/01.webp",
      width: 1600,
      height: 1096,
      alt: "Locate, pop up bazaar",
    },
    images: [
      {
        src: "/images/work/locate/01.webp",
        width: 1600,
        height: 1096,
        alt: "Locate, image 1 of 3",
      },
      {
        src: "/images/work/locate/02.webp",
        width: 1600,
        height: 1200,
        alt: "Locate, image 2 of 3",
      },
      {
        src: "/images/work/locate/03.webp",
        width: 1600,
        height: 1067,
        alt: "Locate, image 3 of 3",
      },
    ],
  },
  {
    slug: "red-bull-off-the-roof",
    name: "Red Bull Off The Roof",
    type: "Event carousel",
    year: "2024",
    disciplines: ["social"],
    context: "A panoramic carousel for a Red Bull Pakistan event.",
    brief:
      "A carousel for Off The Roof, designed to be swiped across as one continuous scene.",
    made: ["Carousel post"],
    cover: {
      src: "/images/work/red-bull-off-the-roof/01.webp",
      width: 1600,
      height: 286,
      alt: "Red Bull Off The Roof, event carousel",
    },
    images: [
      {
        src: "/images/work/red-bull-off-the-roof/01.webp",
        width: 1600,
        height: 286,
        alt: "Red Bull Off The Roof, image 1 of 1",
      },
    ],
  },
  {
    slug: "concrete-chilli",
    name: "Concrete Chilli",
    type: "Apparel house",
    year: "2023",
    disciplines: ["brand"],
    context:
      "A red wordmark, garment tags and an editorial lookbook for a streetwear label.",
    brief:
      "Concrete Chilli launched its Blank Season with a red wordmark, garment tags and a lookbook that treats each drop like an issue of a magazine.",
    made: [
      "Wordmark",
      "Brand tags",
      "A3 posters",
      "Lookbook",
      "Editorial spreads",
      "Palette",
    ],
    cover: {
      src: "/images/work/concrete-chilli/02.webp",
      width: 1080,
      height: 1350,
      alt: "Concrete Chilli, apparel house",
    },
    images: [
      {
        src: "/images/work/concrete-chilli/01.webp",
        width: 1080,
        height: 1350,
        alt: "Concrete Chilli, image 1 of 5",
      },
      {
        src: "/images/work/concrete-chilli/02.webp",
        width: 1080,
        height: 1350,
        alt: "Concrete Chilli, image 2 of 5",
      },
      {
        src: "/images/work/concrete-chilli/03.webp",
        width: 1200,
        height: 1500,
        alt: "Concrete Chilli, image 3 of 5",
      },
      {
        src: "/images/work/concrete-chilli/04.webp",
        width: 1600,
        height: 1067,
        alt: "Concrete Chilli, image 4 of 5",
      },
      {
        src: "/images/work/concrete-chilli/05.webp",
        width: 1600,
        height: 900,
        alt: "Concrete Chilli, image 5 of 5",
      },
    ],
  },
];

/* The featured studies, described the same way for the index. */
const featured: Record<
  string,
  Pick<
    DirectoryEntry,
    "context" | "disciplines" | "year" | "thumb" | "thumbPosition"
  >
> = {
  "dxl-academy": {
    context: "Brand, website and launch for a trading institute in Karachi.",
    disciplines: ["web", "brand"],
    year: "2026",
    thumb: "/images/work/dxl-academy/desktop-home.png",
  },
  kartz: {
    context:
      "A custom Shopify theme and Kartz Installment, an EMI app, for an electronics store in Karachi.",
    disciplines: ["web", "apps"],
    year: "2026",
    thumb: "/images/work/kartz/desktop-home.webp",
    thumbPosition: "0% 0%",
  },
  "lanka-coffee": {
    context:
      "Website and Shopify store for Sri Lankan specialty coffee in the Netherlands.",
    disciplines: ["web"],
    year: "2026",
    thumb: "/images/work/lanka-coffee/desktop-home.png",
  },
  "mandarin-kitchen": {
    context:
      "Identity, menus, glass and launch campaign for a pan Asian kitchen.",
    disciplines: ["brand", "social"],
    year: "2026",
    thumb: "/images/work/mandarin-kitchen/meow.png",
  },
  axelerate: {
    context: "An English and Arabic website for a Dubai BIM consultancy.",
    disciplines: ["web"],
    year: "2026",
    thumb: "/images/work/axelerate/desktop-home.png",
  },
  breakout: {
    context: "Drop concepts, tags and campaign art for a clothing label.",
    disciplines: ["brand", "social"],
    year: "2025",
    thumb: "/images/work/breakout/cafe-sol-stretch.png",
  },
  pgbx: {
    context:
      "A gold and silver app: live rates, a bar wallet and collection at dealers.",
    disciplines: ["apps"],
    year: "2026",
    thumb: "/images/work/pgbx/mobile-rates.png",
  },
};

/* These lead the index, in this order. Every other project follows, newest year first. */
const LEADING = ["dxl-academy", "pgbx", "kartz", "archives"];

const rank = (slug: string): number =>
  LEADING.includes(slug) ? LEADING.indexOf(slug) : LEADING.length;

/* Every project, for the index at the top of the work page. */
export const directory: DirectoryEntry[] = [
  ...liveProjects.map((study) => ({
    slug: study.slug,
    name: study.name,
    type: study.sector.split(" / ").pop() ?? study.sector,
    href: `#${study.slug}`,
    featured: true,
    ...featured[study.slug],
  })),
  ...caseStudies.map((study) => ({
    slug: study.slug,
    name: study.name,
    type: study.type,
    href: `#case-${study.slug}`,
    featured: false,
    context: study.context,
    disciplines: study.disciplines,
    year: study.year,
    thumb: study.cover.src,
  })),
].sort(
  (a, b) => rank(a.slug) - rank(b.slug) || Number(b.year) - Number(a.year),
);
