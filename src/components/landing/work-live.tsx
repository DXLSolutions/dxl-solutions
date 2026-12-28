import type { CSSProperties, FC, ReactNode } from "react";
import type { MotionStyle } from "motion/react";
import type { WorkStudy, WorkStudySlug } from "@/types";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { FocusProbe } from "@/components/motion/focus-probe";
import { SplitReveal } from "@/components/motion/split-reveal";
import { TransitionLink } from "@/components/motion/page-transition";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { ButtonLink } from "@/components/generals/button-link";
import { SectionLabel } from "@/components/generals/section-heading";
import { XMarkOutline } from "@/components/generals/logo";
import { BrowserFrame, PhoneFrame } from "@/components/landing/device-frames";
import { PaletteStrip } from "@/components/landing/work-study";
import { getService } from "@/constants/services";
import { projectLabel } from "@/constants/work";

interface LiveShowcaseProps {
  study: WorkStudy;
  /* The project's place on the work page. It picks how the stage arrives and how the gallery moves, so every project has its own motion. */
  variant?: number;
}

/* Six motion signatures, cycled by a project's place on the page. */
const MOTIONS = 6;

const motionOf = (variant: number): number =>
  ((variant % MOTIONS) + MOTIONS) % MOTIONS;

type Shot = {
  src: string;
  alt: string;
  path?: string;
  /* Width over height of a brand piece on the stage, such as '4/3', and where to crop it. */
  aspect?: string;
  position?: string;
};

type Tile = {
  /* phones: one to three app screens standing in a row; mark: a logo mark centred inside spinning rings. */
  kind: "browser" | "phone" | "phones" | "mark" | "photo" | "cutout" | "range";
  label: string;
  caption: string;
  shots: Shot[];
  position?: string;
};

type Showcase = {
  /* A website shows its pages in browsers and phones, a brand its printed and built pieces, an app its screens in phones. */
  kind?: "site" | "brand" | "app";
  stageLabel?: string;
  stageNote?: string;
  /* Client colours: the glow as an "r g b" triple, a light label tone, the stage and the tile backgrounds. */
  theme: { glow: string; ice: string; deep: string; tile: string };
  /* An app fans main, left and right out as phones, raises phoneBack from the bottom and leaves phoneFront out. */
  stage: {
    main: Shot;
    left: Shot;
    right: Shot;
    phoneBack: Shot;
    phoneFront?: Shot;
  };
  /* The app's own logo mark, floating on the stage beside the phones. */
  mark?: Shot;
  factsTitle: string;
  facts: { value: string; unit: string; label: string }[];
  gallery: {
    heading: string;
    accents: Record<string, string>;
    intro: string;
    tiles: Tile[];
  };
};

const DXL = "/images/work/dxl-academy";
const KARTZ = "/images/work/kartz";
const LANKA = "/images/work/lanka-coffee";
const MANDARIN = "/images/work/mandarin-kitchen";
const AXE = "/images/work/axelerate";
const BKT = "/images/work/breakout";
const PGBX = "/images/work/pgbx";

/*
 * What each live project shows. Facts are what the client publishes about its own product,
 * never invented results. Every gallery has six tiles, filling the bento layout below in order.
 */
const SHOWCASES: Partial<Record<WorkStudySlug, Showcase>> = {
  "dxl-academy": {
    theme: {
      glow: "39 86 200",
      ice: "#a9beeb",
      deep: "#05060b",
      tile: "#070910",
    },
    stage: {
      main: {
        src: `${DXL}/desktop-home.png`,
        alt: "The DXL Academy homepage: Building Pakistan's next generation of digital market professionals",
      },
      left: {
        src: `${DXL}/desktop-academy.png`,
        alt: "The DXL Academy curriculum page, headed Curriculum to a funded desk",
        path: "/academy",
      },
      right: {
        src: `${DXL}/desktop-learn.png`,
        alt: "The DXL Learn page with plain guides to learning digital markets",
        path: "/learn",
      },
      phoneBack: {
        src: `${DXL}/mobile-academy.png`,
        alt: "The DXL Academy curriculum page on a phone",
      },
      phoneFront: {
        src: `${DXL}/mobile-home.png`,
        alt: "The DXL Academy homepage on a phone",
      },
    },
    factsTitle: "The programme we launched",
    facts: [
      { value: "12", unit: "weeks", label: "Per cohort" },
      { value: "288", unit: "hours", label: "Contact time" },
      {
        value: "04",
        unit: "markets",
        label: "Crypto, forex, PSX, global stocks",
      },
      { value: "04", unit: "levels", label: "First chart to funded desk" },
    ],
    gallery: {
      heading: "One system, from the homepage to the trading floor.",
      accents: { floor: "text-ignition" },
      intro:
        "Pages captured from the live site, with the photography the brand uses across the academy.",
      tiles: [
        {
          kind: "browser",
          label: "Academy",
          caption: "Curriculum to a funded desk",
          shots: [
            {
              src: `${DXL}/desktop-academy.png`,
              alt: "The DXL Academy curriculum page",
              path: "/academy",
            },
          ],
        },
        {
          kind: "phone",
          label: "Mobile",
          caption: "Built thumb first",
          shots: [
            {
              src: `${DXL}/mobile-home.png`,
              alt: "The DXL Academy homepage on a phone",
            },
          ],
        },
        {
          kind: "cutout",
          label: "Brand moment",
          caption: "The Vertex mark, held out",
          shots: [
            {
              src: `${DXL}/hologram.webp`,
              alt: "A DXL member holding out the glowing Vertex mark",
            },
          ],
        },
        {
          kind: "photo",
          label: "The space",
          caption: "Trading desks in Karachi",
          shots: [
            {
              src: `${DXL}/desk-academy.webp`,
              alt: "Students working at DXL trading desks with market charts on screen",
            },
          ],
        },
      ],
    },
  },
  kartz: {
    theme: {
      glow: "255 192 0",
      ice: "#ffe08a",
      deep: "#0e0f14",
      tile: "#14151b",
    },
    stage: {
      main: {
        src: `${KARTZ}/desktop-home.webp`,
        alt: "The Kartz.pk homepage: On the move, with phones, electronics and home appliances at the best cash prices",
      },
      left: {
        src: `${KARTZ}/desktop-instalments.webp`,
        alt: "The Easy instalments collection with filters and 298 products",
        path: "/collections/easy-instalments",
      },
      right: {
        src: `${KARTZ}/desktop-plan.webp`,
        alt: "A product page with the instalment plans open: 3, 6, 9 or 12 months with 30% on delivery",
        path: "/products/xiaomi-redmi-note-15-pro-8gb-256gb",
      },
      phoneBack: {
        src: `${KARTZ}/mobile-plan.webp`,
        alt: "The instalment plan picker on a phone",
      },
      phoneFront: {
        src: `${KARTZ}/mobile-home.webp`,
        alt: "The Kartz.pk homepage on a phone",
      },
    },
    factsTitle: "The store we launched",
    facts: [
      {
        value: "298",
        unit: "products",
        label: "Available on easy instalments",
      },
      {
        value: "15",
        unit: "brands",
        label: "From Haier and Dawlance to Xiaomi and TCL",
      },
      { value: "04", unit: "plans", label: "3, 6, 9 or 12 months" },
      { value: "30%", unit: "upfront", label: "On delivery, the rest monthly" },
    ],
    gallery: {
      heading: "A Shopify store with instalments built in.",
      accents: { instalments: "text-ignition" },
      intro:
        "Pages captured from the live store, including the plan based EMI from Kartz Installment, the unlisted Shopify app we built for the store.",
      tiles: [
        {
          kind: "browser",
          label: "Kartz Installment",
          caption: "Plan based EMI on every product page",
          shots: [
            {
              src: `${KARTZ}/desktop-plan.webp`,
              alt: "The Kartz instalment plans: 3 months at Rs 28,000, 6 months at Rs 15,750, 9 and 12 months, with the plan summary",
              path: "/products/xiaomi-redmi-note-15-pro-8gb-256gb",
            },
          ],
        },
        {
          kind: "phone",
          label: "Mobile",
          caption: "Pick a plan with one thumb",
          shots: [
            {
              src: `${KARTZ}/mobile-plan.webp`,
              alt: "The instalment plan picker on a phone, with 6 months marked popular",
            },
          ],
        },
        {
          kind: "phones",
          label: "Mobile store",
          caption: "Home, product and plans",
          shots: [
            {
              src: `${KARTZ}/mobile-home.webp`,
              alt: "The Kartz.pk homepage on a phone",
            },
            {
              src: `${KARTZ}/mobile-product.webp`,
              alt: "A Kartz.pk product page on a phone",
            },
            {
              src: `${KARTZ}/mobile-plan.webp`,
              alt: "The Kartz.pk instalment plans on a phone",
            },
          ],
        },
        {
          kind: "browser",
          label: "The promise",
          caption: "Check & Pay, Kar lo bargain, sealed phones",
          shots: [
            {
              src: `${KARTZ}/desktop-promise.webp`,
              alt: "The Kartz promise: Check & Pay, Kar lo bargain, factory-sealed phones and after-sales support",
            },
          ],
        },
      ],
    },
  },
  "lanka-coffee": {
    theme: {
      glow: "196 122 76",
      ice: "#e9cfb3",
      deep: "#0e0907",
      tile: "#130d0a",
    },
    stage: {
      main: {
        src: `${LANKA}/desktop-home.png`,
        alt: "The Lanka Coffee homepage: Traceable from the soil to the soul",
      },
      left: {
        src: `${LANKA}/desktop-mission.png`,
        alt: "The Lanka Coffee mission page, A brand with a clear vision",
        path: "/en/about-us",
      },
      right: {
        src: `${LANKA}/desktop-business.png`,
        alt: "The Lanka Business page offering direct trade coffee to companies",
        path: "/en/business",
      },
      phoneBack: {
        src: `${LANKA}/mobile-mission.png`,
        alt: "The Lanka Coffee mission page on a phone",
      },
      phoneFront: {
        src: `${LANKA}/mobile-home.png`,
        alt: "The Lanka Coffee homepage on a phone",
      },
    },
    factsTitle: "The brand we launched",
    facts: [
      {
        value: "800+",
        unit: "farmers",
        label: "Worked with directly in Sri Lanka",
      },
      { value: "83.5", unit: "points", label: "Specialty cup score" },
      {
        value: "03",
        unit: "coffees",
        label: "Mosa, Silky and Salomé in the shop",
      },
      { value: "02", unit: "languages", label: "Dutch and English" },
    ],
    gallery: {
      heading: "From the Sri Lankan hills to a cup in Gouda.",
      accents: { gouda: "text-ignition" },
      intro:
        "Pages captured from the live site, with the product and origin photography Lanka Coffee uses across the brand.",
      tiles: [
        {
          kind: "photo",
          label: "Origin",
          caption: "Traced back to the farm",
          position: "62% 40%",
          shots: [
            {
              src: `${LANKA}/farmer.jpg`,
              alt: "A coffee picker with a basket of red cherries in the Sri Lankan hills",
            },
          ],
        },
        {
          kind: "photo",
          label: "The harvest",
          caption: "Hand picked cherries",
          position: "50% 55%",
          shots: [
            {
              src: `${LANKA}/cherries.jpg`,
              alt: "Woven baskets full of ripe red coffee cherries",
            },
          ],
        },
        {
          kind: "range",
          label: "The range",
          caption: "Mosa, Silky and the Huskee cup",
          shots: [
            {
              src: `${LANKA}/bag-mosa.jpg`,
              alt: "The Mosa single origin coffee bag",
            },
            {
              src: `${LANKA}/bag-silky.jpg`,
              alt: "The Silky blend coffee bag",
            },
            { src: `${LANKA}/cup.jpg`, alt: "The Lanka Coffee Huskee cup" },
          ],
        },
        {
          kind: "browser",
          label: "Business",
          caption: "Direct trade for offices and hospitality",
          shots: [
            {
              src: `${LANKA}/desktop-business.png`,
              alt: "The Lanka Business page",
              path: "/en/business",
            },
          ],
        },
      ],
    },
  },
  "mandarin-kitchen": {
    kind: "brand",
    stageLabel: "Brand identity / Karachi",
    stageNote: "Glass, print and outdoor",
    theme: {
      glow: "224 30 34",
      ice: "#f3c9c4",
      deep: "#0d0505",
      tile: "#140707",
    },
    stage: {
      main: {
        src: `${MANDARIN}/storefront.png`,
        alt: "The Mandarin Kitchen storefront at night with the wordmark and peony art on the glass",
        aspect: "4/3",
      },
      left: {
        src: `${MANDARIN}/poster.png`,
        alt: "A Mandarin Kitchen poster in a subway car: an authentic pan Asian experience coming soon to Karachi",
        aspect: "4/3",
      },
      right: {
        src: `${MANDARIN}/billboard.png`,
        alt: "A red Mandarin Kitchen billboard with dumplings and chopsticks, opening soon in Karachi",
        aspect: "3/2",
      },
      phoneBack: {
        src: `${MANDARIN}/phone.png`,
        alt: "An oxblood Mandarin Kitchen apron with white peony art",
        aspect: "516/964",
      },
      phoneFront: {
        src: `${MANDARIN}/meow.png`,
        alt: "The red Mandarin poster with 橘子 in white over a dragon",
        aspect: "4/5",
      },
    },
    factsTitle: "The identity at a glance",
    facts: [
      {
        value: "08",
        unit: "touchpoints",
        label: "From storefront glass to napkins",
      },
      {
        value: "02",
        unit: "scripts",
        label: "Latin display type with 橘子 in Chinese",
      },
      {
        value: "01",
        unit: "seal",
        label: "A lattice window mark on everything",
      },
      { value: "03", unit: "reds", label: "Lacquer, oxblood and lantern" },
    ],
    gallery: {
      heading: "One kitchen, from the window to the napkin.",
      accents: { napkin: "text-ignition" },
      intro:
        "Pieces from the identity system, each one carrying the wordmark, the lattice seal or the peony art.",
      tiles: [
        {
          kind: "photo",
          label: "Menu",
          caption: "Mains, drinks and a hang tag",
          position: "55% 50%",
          shots: [
            {
              src: `${MANDARIN}/menu.png`,
              alt: "The Mandarin Kitchen menus in oxblood and rice paper with an MK hang tag",
            },
          ],
        },
        {
          kind: "photo",
          label: "Poster",
          caption: "橘子, the mandarin, over a dragon",
          position: "50% 20%",
          shots: [
            {
              src: `${MANDARIN}/meow.png`,
              alt: "The red Mandarin poster with Chinese characters over a dragon",
            },
          ],
        },
        {
          kind: "photo",
          label: "Uniform",
          caption: "Aprons for the kitchen team",
          position: "50% 45%",
          shots: [
            {
              src: `${MANDARIN}/phone.png`,
              alt: "An oxblood Mandarin Kitchen apron with the wordmark and peony art",
            },
          ],
        },
        {
          kind: "photo",
          label: "Outdoor",
          caption: "Opening soon in Karachi",
          position: "50% 45%",
          shots: [
            {
              src: `${MANDARIN}/billboard.png`,
              alt: "The Mandarin Kitchen billboard against a blue sky",
            },
          ],
        },
      ],
    },
  },
  axelerate: {
    theme: {
      glow: "201 162 72",
      ice: "#ecd492",
      deep: "#070604",
      tile: "#0d0b07",
    },
    stage: {
      main: {
        src: `${AXE}/desktop-home.png`,
        alt: "The Axelerate Engineering homepage: Quality BIM solutions, with a gold wireframe model",
      },
      left: {
        src: `${AXE}/desktop-services.png`,
        alt: "The Axelerate services page with BIM modeling, point cloud and shop drawing cards",
        path: "/services",
      },
      right: {
        src: `${AXE}/desktop-visualization.png`,
        alt: "The Axelerate visualization service page with a rendered villa",
        path: "/visualization",
      },
      phoneBack: {
        src: `${AXE}/mobile-services.png`,
        alt: "The Axelerate services page on a phone",
      },
      phoneFront: {
        src: `${AXE}/mobile-home.png`,
        alt: "The Axelerate homepage on a phone",
      },
    },
    factsTitle: "The firm we launched online",
    facts: [
      { value: "2018", unit: "founded", label: "Engineering since day one" },
      { value: "500+", unit: "projects", label: "Delivered around the world" },
      { value: "07", unit: "services", label: "From BIM modeling to staffing" },
      { value: "02", unit: "languages", label: "English and Arabic" },
    ],
    gallery: {
      heading: "Built as precisely as the models it sells.",
      accents: { precisely: "text-ignition" },
      intro:
        "Pages captured from the live site, with the BIM models the team shows on its own service pages.",
      tiles: [
        {
          kind: "browser",
          label: "Services",
          caption: "One page for each BIM service",
          shots: [
            {
              src: `${AXE}/desktop-modeling.png`,
              alt: "The Axelerate BIM modeling page",
              path: "/bim-modeling",
            },
          ],
        },
        {
          kind: "phone",
          label: "Mobile",
          caption: "Built thumb first",
          shots: [
            {
              src: `${AXE}/mobile-home.png`,
              alt: "The Axelerate homepage on a phone",
            },
          ],
        },
        {
          kind: "cutout",
          label: "BIM model",
          caption: "A whole house, room by room",
          shots: [
            {
              src: `${AXE}/bim-house.png`,
              alt: "A cutaway BIM model of a house showing every room and its furniture",
            },
          ],
        },
        {
          kind: "browser",
          label: "About",
          caption: "Founded in 2018, working worldwide",
          shots: [
            {
              src: `${AXE}/desktop-about.png`,
              alt: "The About Axelerate page with gold wireframe towers",
              path: "/about-axelerate",
            },
          ],
        },
      ],
    },
  },
  breakout: {
    kind: "brand",
    stageLabel: "Brand identity / Two drops",
    stageNote: "Flight 24 and Café Sol",
    theme: {
      glow: "226 208 64",
      ice: "#f3e98a",
      deep: "#0b0a05",
      tile: "#12110a",
    },
    stage: {
      main: {
        src: `${BKT}/gate-24.png`,
        alt: "Models at gate 24 with BKT passports and yellow boarding passes for the Flight 24 drop",
        aspect: "4/3",
        position: "50% 18%",
      },
      left: {
        src: `${BKT}/cafe-sol-stretch.png`,
        alt: "A model stretching on a warm brown set for the Café Sol drop",
        aspect: "4/3",
        position: "50% 72%",
      },
      right: {
        src: `${BKT}/cafe-sol-green.png`,
        alt: "A model lying on a green studio set with the Café Sol wordmark",
        aspect: "4/3",
        position: "50% 72%",
      },
      phoneBack: {
        src: `${BKT}/passenger-approved.png`,
        alt: "A yellow BKT passenger card stamped approved",
        aspect: "1366/1716",
      },
      phoneFront: {
        src: `${BKT}/bkt-lookbook.png`,
        alt: "A black and white lookbook page with the BKT mark and a model at check in",
        aspect: "1284/1714",
      },
    },
    factsTitle: "The drops at a glance",
    facts: [
      { value: "02", unit: "drops", label: "Flight 24 and Café Sol" },
      { value: "24", unit: "looks", label: "Each with its own passenger card" },
      { value: "10", unit: "tags", label: "Luggage tags for Flight 24" },
      {
        value: "01",
        unit: "airline",
        label: "BKT, Breakout Airlines, invented for the shoot",
      },
    ],
    gallery: {
      heading: "Two drops, one label, ready for boarding.",
      accents: { boarding: "text-ignition" },
      intro:
        "Campaign pieces from both drops, from the gate shoot and passenger cards to the Café Sol studio sets.",
      tiles: [
        {
          kind: "photo",
          label: "Campaign",
          caption: "Boarding at gate 24",
          position: "50% 20%",
          shots: [
            {
              src: `${BKT}/gate-24.png`,
              alt: "Models at a staged boarding gate holding BKT passports",
            },
          ],
        },
        {
          kind: "photo",
          label: "Passenger card",
          caption: "Look 4, approved",
          position: "30% 20%",
          shots: [
            {
              src: `${BKT}/passenger-approved.png`,
              alt: "A BKT passenger card for look 4 with a red approved stamp",
            },
          ],
        },
        {
          kind: "photo",
          label: "Lookbook",
          caption: "Minimal fits, bold energy",
          position: "40% 40%",
          shots: [
            {
              src: `${BKT}/bkt-lookbook.png`,
              alt: "A lookbook page with the BKT mark over a black and white photo",
            },
          ],
        },
        {
          kind: "range",
          label: "Café Sol",
          caption: "Coffee, culture, connection",
          shots: [
            {
              src: `${BKT}/cafe-sol-green.png`,
              alt: "A model on a green studio set for Café Sol",
            },
            {
              src: `${BKT}/cafe-sol-look.png`,
              alt: "A model in a sage sweatshirt on a brown set for Café Sol",
            },
            {
              src: `${BKT}/cafe-sol-stretch.png`,
              alt: "A model stretching on a brown set for Café Sol",
            },
          ],
        },
      ],
    },
  },
  pgbx: {
    kind: "app",
    stageLabel: "Customer app / Pakistan",
    stageNote: "Browsing as a guest",
    theme: {
      glow: "28 140 84",
      ice: "#f4d58a",
      deep: "#03120a",
      tile: "#061a10",
    },
    stage: {
      main: {
        src: `${PGBX}/mobile-rates.png`,
        alt: "The PGBX rates screen for a guest: today's gold and silver rates per tola, updated live",
      },
      left: {
        src: `${PGBX}/mobile-splash.png`,
        alt: "The PGBX splash screen with the gold coin mark: Pakistan Gold Bullion Exchange",
      },
      right: {
        src: `${PGBX}/mobile-services.png`,
        alt: "The PGBX services screen with the free jewellery worth calculator, doorstep appraisal, gifts and collection",
      },
      phoneBack: {
        src: `${PGBX}/mobile-login.png`,
        alt: "The PGBX sign in screen with live rates and a one-time code by SMS or WhatsApp",
      },
    },
    mark: {
      src: `${PGBX}/coin.svg`,
      alt: "The PGBX coin mark, a gold crescent and star on green",
    },
    factsTitle: "The app at a glance",
    facts: [
      { value: "10", unit: "seconds", label: "Between live rate updates" },
      {
        value: "250",
        unit: "dealers",
        label: "Where customers collect their bars",
      },
      {
        value: "999.0",
        unit: "purity",
        label: "Whole gold and silver bars only",
      },
      {
        value: "04",
        unit: "services",
        label: "Worth, appraisal, gifts and collection",
      },
    ],
    gallery: {
      heading: "Gold you can check, buy and hold, right in your pocket.",
      accents: { pocket: "text-ignition" },
      intro:
        "Screens captured from the app exactly as a guest sees them, before any login, with the live rates of the moment.",
      tiles: [
        {
          kind: "phones",
          label: "First launch",
          caption: "Splash, sign in, then today's rates",
          shots: [
            { src: `${PGBX}/mobile-splash.png`, alt: "The PGBX splash screen" },
            { src: `${PGBX}/mobile-login.png`, alt: "The PGBX sign in screen" },
            { src: `${PGBX}/mobile-rates.png`, alt: "The PGBX rates screen" },
          ],
        },
        {
          kind: "phone",
          label: "Rates",
          caption: "Refreshed every 10 seconds",
          shots: [
            {
              src: `${PGBX}/mobile-rates.png`,
              alt: "Gold and silver rates per tola and per gram on the PGBX app",
            },
          ],
        },
        {
          kind: "mark",
          label: "The mark",
          caption: "Crescent and star in gold",
          shots: [{ src: `${PGBX}/coin.svg`, alt: "The PGBX coin mark" }],
        },
        {
          kind: "phones",
          label: "Guest mode",
          caption: "Browse free, log in only to buy",
          shots: [
            {
              src: `${PGBX}/mobile-login.png`,
              alt: "The PGBX sign in screen with a link to browse rates as a guest",
            },
            {
              src: `${PGBX}/mobile-services.png`,
              alt: "The PGBX services open to guests",
            },
          ],
        },
      ],
    },
  },
};

/* A pulsing live marker, shared by the header and the stage. */
const LiveDot: FC<{ className?: string }> = ({ className }): ReactNode => {
  return (
    <span aria-hidden className={cn("relative flex size-2", className)}>
      <span className="absolute inset-0 animate-ping-soft rounded-full bg-ignition" />
      <span className="relative size-2 rounded-full bg-ignition" />
    </span>
  );
};

const hostOf = (domain: string, path?: string): string =>
  `${domain}${path ?? ""}`;

interface StageScreenProps {
  shot: Shot;
  domain: string;
  brand: boolean;
  sizes: string;
  priority?: boolean;
}

/* One wide piece on the stage: a page in a browser for a website, a framed print for a brand. */
const StageScreen: FC<StageScreenProps> = ({
  shot,
  domain,
  brand,
  sizes,
  priority = false,
}): ReactNode => {
  if (!brand) {
    return (
      <BrowserFrame
        src={shot.src}
        alt={shot.alt}
        domain={hostOf(domain, shot.path)}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  return <PrintFrame shot={shot} sizes={sizes} priority={priority} />;
};

/* A brand piece with a hairline edge and a deep shadow, at its own proportions. */
const PrintFrame: FC<{ shot: Shot; sizes: string; priority?: boolean }> = ({
  shot,
  sizes,
  priority = false,
}): ReactNode => {
  return (
    <div
      className="relative overflow-hidden rounded-[3px] bg-(--lv-tile) shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85),0_0_0_1px_rgb(255_255_255/0.1)]"
      style={{ aspectRatio: shot.aspect ?? "4/3" }}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: shot.position ?? "50% 50%" }}
      />
    </div>
  );
};

/* An app's logo mark: the coin itself with a warm halo, a spinning dashed ring and a faint outer ring. */
const CoinMark: FC<{ shot: Shot; sizes: string }> = ({
  shot,
  sizes,
}): ReactNode => {
  return (
    <div className="relative aspect-square">
      <span
        aria-hidden
        className="absolute -inset-[44%] rounded-full border border-(--lv-ice)/10"
      />
      <span
        aria-hidden
        className="absolute -inset-[22%] animate-spin-slow rounded-full border border-dashed border-(--lv-ice)/35"
      />
      <span
        aria-hidden
        className="absolute inset-[6%] rounded-full shadow-[0_0_70px_14px_rgb(200_150_43/0.35)]"
      />
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={sizes}
        className="object-contain drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)]"
      />
    </div>
  );
};

/*
 * The hero stage: the live homepage in a browser that tips upright as it scrolls in, two more pages
 * fanned out behind it, and phones rising from the bottom edge, all over the client's own light.
 * An app fans its screens out as phones around the main one, with its logo mark floating beside them.
 * Each layer drifts at its own speed, so the composition opens up as it passes.
 */
interface ShowcaseStageProps {
  domain: string;
  showcase: Showcase;
  variant: number;
}

const ShowcaseStage: FC<ShowcaseStageProps> = ({
  domain,
  showcase,
  variant,
}): ReactNode => {
  const { stage } = showcase;
  const brand = showcase.kind === "brand";
  const app = showcase.kind === "app";
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: enter } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rotateX = useTransform(enter, [0, 1], [22, 0]);
  const mainScale = useTransform(enter, [0, 1], [0.84, 1]);
  const leftX = useTransform(enter, [0, 1], ["18%", "0%"]);
  const rightX = useTransform(enter, [0, 1], ["-18%", "0%"]);
  const backY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [90, -10]);
  const phoneBackY = useTransform(scrollYProgress, [0, 1], [130, 10]);
  const markRotate = useTransform(scrollYProgress, [0, 1], [-40, 50]);
  const coinY = useTransform(scrollYProgress, [0, 1], [110, -60]);
  const coinRotate = useTransform(scrollYProgress, [0, 1], [-28, 18]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  /*
   * How the whole stage arrives, one signature per project: it grows out of the page, wipes open
   * from the left, stands up out of a 3D tilt, unfolds from a centre line, opens from a circle or
   * straightens out of a skew. Every one sinks back a little and dims as it leaves.
   */
  /* Every entrance starts partly open and completes early, so the stage is never an empty dark box while it scrolls in. */
  const entry = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const frameOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0.55]);
  const exitScale = useTransform(scrollYProgress, [0.7, 1], [1, 0.93]);
  const growScale = useTransform(
    scrollYProgress,
    [0, 0.42, 0.7, 1],
    [0.86, 1, 1, 0.93],
  );
  const wipeEdge = useTransform(entry, [0, 1], [55, 0]);
  const wipeClip = useMotionTemplate`inset(0% ${wipeEdge}% 0% 0%)`;
  const wipeX = useTransform(entry, [0, 1], [-60, 0]);
  const riseRotate = useTransform(entry, [0, 1], [30, 0]);
  const riseY = useTransform(entry, [0, 1], [140, 0]);
  const foldEdge = useTransform(entry, [0, 1], [32, 0]);
  const foldClip = useMotionTemplate`inset(${foldEdge}% 0% ${foldEdge}% 0%)`;
  const irisRadius = useTransform(entry, [0, 1], [24, 80]);
  const irisClip = useMotionTemplate`circle(${irisRadius}% at 50% 55%)`;
  const skew = useTransform(entry, [0, 1], [8, 0]);
  const skewY = useTransform(entry, [0, 1], [90, 0]);

  const frameStyles: MotionStyle[] = [
    { scale: growScale, opacity: frameOpacity },
    {
      clipPath: wipeClip,
      WebkitClipPath: wipeClip,
      x: wipeX,
      scale: exitScale,
      opacity: frameOpacity,
    },
    {
      rotateX: riseRotate,
      y: riseY,
      scale: exitScale,
      opacity: frameOpacity,
      transformPerspective: 1600,
      transformOrigin: "50% 100%",
    },
    {
      clipPath: foldClip,
      WebkitClipPath: foldClip,
      scale: exitScale,
      opacity: frameOpacity,
    },
    {
      clipPath: irisClip,
      WebkitClipPath: irisClip,
      scale: exitScale,
      opacity: frameOpacity,
    },
    { skewY: skew, y: skewY, scale: exitScale, opacity: frameOpacity },
  ];

  return (
    <div ref={ref} className="shell relative mt-14 md:mt-20">
      <motion.div
        className="will-change-transform"
        style={frameStyles[motionOf(variant)]}
      >
        <div className="chamfer relative aspect-[4/5] overflow-hidden bg-(--lv-deep) [--chamfer:22px] sm:aspect-[16/12] md:[--chamfer:32px] lg:aspect-[16/9]">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_0%,rgb(var(--lv-glow)/0.6),transparent_72%)] will-change-transform"
            style={{ y: glowY }}
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(40%_40%_at_85%_95%,rgb(var(--lv-glow)/0.28),transparent_70%)]"
          />
          <div
            aria-hidden
            className="blueprint-grid edge-fade-radial absolute inset-0 opacity-40"
          />
          <div
            aria-hidden
            className="absolute inset-x-[18%] top-0 h-px bg-linear-to-r from-transparent via-(--lv-ice)/70 to-transparent"
          />

          <motion.div
            aria-hidden
            className="absolute left-1/2 top-1/2 w-[78%] max-w-[900px] -translate-x-1/2 -translate-y-1/2 text-[rgb(var(--lv-glow)/0.3)] will-change-transform"
            style={{ rotate: markRotate }}
          >
            <XMarkOutline className="h-auto w-full" />
          </motion.div>

          <div className="absolute left-5 top-5 z-30 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-(--lv-ice) md:left-8 md:top-7">
            <LiveDot />
            {showcase.stageLabel ?? `Live at ${domain}`}
          </div>
          <div className="absolute right-5 top-5 z-30 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:block md:right-8 md:top-7">
            {showcase.stageNote ?? "Desktop and mobile"}
          </div>

          {app && (
            <>
              <motion.div
                className="absolute left-[-6%] top-[24%] z-0 w-[36%] sm:left-[14%] sm:top-[18%] sm:w-[23%] lg:left-[25%] lg:top-[17%] lg:w-[16%] will-change-transform"
                style={{ x: leftX, y: backY }}
              >
                <div className="-rotate-[8deg] opacity-85">
                  <PhoneFrame
                    src={stage.left.src}
                    alt={stage.left.alt}
                    sizes="(min-width: 1024px) 16vw, 36vw"
                  />
                </div>
              </motion.div>

              <motion.div
                className="absolute right-[-6%] top-[22%] z-0 w-[36%] sm:right-[14%] sm:top-[16%] sm:w-[23%] lg:right-[25%] lg:top-[15%] lg:w-[16%] will-change-transform"
                style={{ x: rightX, y: backY }}
              >
                <div className="rotate-[7deg] opacity-85">
                  <PhoneFrame
                    src={stage.right.src}
                    alt={stage.right.alt}
                    sizes="(min-width: 1024px) 16vw, 36vw"
                  />
                </div>
              </motion.div>

              <motion.div
                className="absolute left-1/2 top-[9%] z-10 w-[44%] -translate-x-1/2 sm:top-[7%] sm:w-[29%] lg:top-[10%] lg:w-[20%]"
                style={{
                  rotateX,
                  scale: mainScale,
                  transformPerspective: 1400,
                  transformOrigin: "50% 100%",
                }}
              >
                <PhoneFrame
                  src={stage.main.src}
                  alt={stage.main.alt}
                  sizes="(min-width: 1024px) 20vw, 44vw"
                  priority
                />
              </motion.div>

              <motion.div
                className="absolute bottom-[-14%] left-[6%] z-20 hidden w-[14%] lg:block will-change-transform"
                style={{ y: phoneBackY }}
              >
                <div className="-rotate-[10deg]">
                  <PhoneFrame
                    src={stage.phoneBack.src}
                    alt={stage.phoneBack.alt}
                    sizes="14vw"
                  />
                </div>
              </motion.div>

              {showcase.mark && (
                <motion.div
                  className="absolute bottom-[8%] right-[6%] z-20 w-[22%] sm:w-[14%] lg:bottom-auto lg:right-[9%] lg:top-[22%] lg:w-[11%] will-change-transform"
                  style={{ y: coinY, rotate: coinRotate }}
                >
                  <CoinMark
                    shot={showcase.mark}
                    sizes="(min-width: 1024px) 11vw, 22vw"
                  />
                </motion.div>
              )}
            </>
          )}

          {!app && (
            <>
              <motion.div
                className="absolute left-[3%] top-[13%] z-0 hidden w-[44%] lg:block will-change-transform"
                style={{ x: leftX, y: backY }}
              >
                <div className="-rotate-[7deg] opacity-80">
                  <StageScreen
                    shot={stage.left}
                    domain={domain}
                    brand={brand}
                    sizes="34vw"
                  />
                </div>
              </motion.div>

              <motion.div
                className="absolute right-[3%] top-[11%] z-0 hidden w-[42%] lg:block will-change-transform"
                style={{ x: rightX, y: backY }}
              >
                <div className="rotate-[6deg] opacity-80">
                  <StageScreen
                    shot={stage.right}
                    domain={domain}
                    brand={brand}
                    sizes="32vw"
                  />
                </div>
              </motion.div>

              <motion.div
                className="absolute left-1/2 top-[15%] z-10 w-[90%] -translate-x-1/2 sm:top-[14%] sm:w-[80%] lg:top-[16%] lg:w-[58%]"
                style={{
                  rotateX,
                  scale: mainScale,
                  transformPerspective: 1400,
                  transformOrigin: "50% 100%",
                }}
              >
                <StageScreen
                  shot={stage.main}
                  domain={domain}
                  brand={brand}
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  priority
                />
              </motion.div>

              <motion.div
                className="absolute bottom-[-24%] left-[6%] z-20 w-[34%] sm:bottom-[-30%] sm:w-[24%] lg:bottom-[-26%] lg:left-[9%] lg:w-[14%] will-change-transform"
                style={{ y: phoneBackY }}
              >
                <div className="-rotate-[8deg]">
                  {brand ? (
                    <PrintFrame
                      shot={stage.phoneBack}
                      sizes="(min-width: 1024px) 14vw, 34vw"
                    />
                  ) : (
                    <PhoneFrame
                      src={stage.phoneBack.src}
                      alt={stage.phoneBack.alt}
                      sizes="(min-width: 1024px) 14vw, 34vw"
                    />
                  )}
                </div>
              </motion.div>

              {stage.phoneFront && (
                <motion.div
                  className="absolute bottom-[-20%] right-[5%] z-20 w-[42%] sm:bottom-[-26%] sm:w-[28%] lg:bottom-[-22%] lg:right-[8%] lg:w-[17%] will-change-transform"
                  style={{ y: phoneY }}
                >
                  <div className="rotate-[5deg]">
                    {brand ? (
                      <PrintFrame
                        shot={stage.phoneFront}
                        sizes="(min-width: 1024px) 17vw, 42vw"
                      />
                    ) : (
                      <PhoneFrame
                        src={stage.phoneFront.src}
                        alt={stage.phoneFront.alt}
                        sizes="(min-width: 1024px) 17vw, 42vw"
                      />
                    )}
                  </div>
                </motion.div>
              )}
            </>
          )}

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[12%] bg-linear-to-t from-(--lv-deep) to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
};

interface AngleTileProps {
  label: string;
  caption: string;
  className?: string;
  children: ReactNode;
  delay?: number;
  /* How far the tile drifts against the scroll, in pixels; tiles with different speeds pull apart in depth. */
  speed?: number;
  /* The tile's place in the gallery, which sets the side it swings or scatters in from. */
  index?: number;
  /* The project's motion signature, see MOTIONS. */
  variant?: number;
}

/*
 * One tile of the every angle gallery: a chamfered frame with a mono caption that lifts its content
 * on hover or focus. How it moves with the scroll is the project's own: drifting at its own speed,
 * fanning in like a hand of cards, zooming up, standing up out of a 3D tilt, scattering in from the
 * sides, or rising behind a curtain. Its content always moves against the frame for depth.
 */
const AngleTile: FC<AngleTileProps> = ({
  label,
  caption,
  className,
  children,
  delay = 0,
  speed = 40,
  index = 0,
  variant = 0,
}): ReactNode => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const side = index % 2 ? 1 : -1;
  const entry = useTransform(scrollYProgress, [0, 0.32], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const innerY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const innerScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.12, 1.04, 1.12],
  );
  const fanX = useTransform(entry, [0, 1], [side * 70, 0]);
  const fanRotate = useTransform(entry, [0, 1], [side * 7, 0]);
  const zoom = useTransform(entry, [0, 1], [0.8, 1]);
  const innerZoom = useTransform(entry, [0, 1], [1.35, 1.04]);
  const tilt = useTransform(entry, [0, 1], [26, 0]);
  const tiltY = useTransform(entry, [0, 1], [70, 0]);
  const scatterX = useTransform(entry, [0, 1], [side * 130, 0]);
  const scatterRotate = useTransform(entry, [0, 1], [side * -4, 0]);
  const innerX = useTransform(entry, [0, 1], [side * -40, 0]);
  const curtain = useTransform(entry, [0, 1], [55, 0]);
  const curtainClip = useMotionTemplate`inset(${curtain}% 0% 0% 0%)`;

  const styles: { outer: MotionStyle; inner: MotionStyle }[] = [
    { outer: { y }, inner: { y: innerY, scale: innerScale } },
    {
      outer: {
        x: fanX,
        rotate: fanRotate,
        transformOrigin: side > 0 ? "100% 100%" : "0% 100%",
      },
      inner: { y: innerY, scale: 1.08 },
    },
    { outer: { scale: zoom }, inner: { scale: innerZoom } },
    {
      outer: {
        rotateX: tilt,
        y: tiltY,
        transformPerspective: 1200,
        transformOrigin: "50% 100%",
      },
      inner: { y: innerY, scale: innerScale },
    },
    {
      outer: { x: scatterX, rotate: scatterRotate },
      inner: { x: innerX, scale: 1.1 },
    },
    {
      outer: { clipPath: curtainClip, WebkitClipPath: curtainClip, y },
      inner: { y: innerY, scale: innerScale },
    },
  ];
  const signature = motionOf(variant);
  const { outer, inner } = styles[signature];

  return (
    <motion.div
      ref={ref}
      className={cn("relative will-change-transform", className)}
      style={outer}
    >
      <Reveal
        y={signature === 0 || signature === 5 ? 70 : 30}
        scale={0.94}
        delay={delay}
        duration={1.2}
        className="group/focus group relative h-full"
      >
        <FocusProbe />
        <div className="chamfer relative h-full overflow-hidden bg-(--lv-tile) [--chamfer:20px]">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgb(var(--lv-glow)/0.32),transparent_75%)] opacity-70 transition-opacity duration-700 group-hover:opacity-100 max-lg:group-data-[focus=on]/focus:opacity-100"
          />
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={inner}
          >
            {children}
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-linear-to-t from-(--lv-deep)/90 via-(--lv-deep)/40 to-transparent p-4 pt-16 md:p-5 md:pt-20">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-(--lv-ice)">
              {label}
            </span>
            <span className="text-right text-sm font-medium text-white/85">
              {caption}
            </span>
          </div>
        </div>
      </Reveal>
    </motion.div>
  );
};

const HOVER_LIFT =
  "transition-[translate,scale] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.02] max-lg:group-data-[focus=on]/focus:-translate-y-2";
const HOVER_ZOOM =
  "transition-[scale] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] max-lg:group-data-[focus=on]/focus:scale-[1.06]";

/* Where each of the six tiles sits in the bento grid, in order. */
const TILE_LAYOUT = [
  "aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[32rem] lg:h-[36rem]",
  "aspect-[4/5] md:col-span-5 md:aspect-auto md:h-[32rem] lg:h-[36rem]",
  "aspect-[4/5] md:col-span-4 md:aspect-auto md:h-[30rem]",
  "aspect-[4/3] md:col-span-8 md:aspect-auto md:h-[30rem]",
  "aspect-[4/3] md:col-span-6 md:aspect-auto md:h-[26rem]",
  "aspect-[4/3] md:col-span-6 md:aspect-auto md:h-[26rem]",
];

/* Drift speed of each tile, in order. Neighbours differ by less than the row gap, so tiles never touch. */
const TILE_SPEED = [20, 55, 35, 65, 30, 60];

const TileContent: FC<{ tile: Tile; domain: string }> = ({
  tile,
  domain,
}): ReactNode => {
  const [shot] = tile.shots;

  if (tile.kind === "browser") {
    return (
      <div className="absolute inset-x-[7%] top-[9%] md:top-[10%]">
        <div className={HOVER_LIFT}>
          <BrowserFrame
            src={shot.src}
            alt={shot.alt}
            domain={hostOf(domain, shot.path)}
            sizes="(min-width: 768px) 52vw, 90vw"
          />
        </div>
      </div>
    );
  }

  if (tile.kind === "phone") {
    return (
      <div className="absolute bottom-[-26%] left-1/2 w-[46%] -translate-x-1/2 md:w-[48%] lg:w-[42%]">
        <div className={HOVER_LIFT}>
          <PhoneFrame
            src={shot.src}
            alt={shot.alt}
            sizes="(min-width: 768px) 18vw, 46vw"
          />
        </div>
      </div>
    );
  }

  if (tile.kind === "phones") {
    const middle = (tile.shots.length - 1) / 2;
    const width =
      tile.shots.length > 2
        ? "w-[30%]"
        : tile.shots.length > 1
          ? "w-[34%]"
          : "w-[40%]";

    return (
      <div className="absolute inset-x-[6%] top-[11%] flex justify-center gap-[3%]">
        {tile.shots.map((item, index) => {
          const offset = index - middle;

          return (
            <div
              key={item.src}
              className={cn("max-w-[15rem]", width, HOVER_LIFT)}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div
                style={{
                  rotate: `${offset * 5}deg`,
                  translate: `0 ${Math.abs(offset) * 9}%`,
                }}
              >
                <PhoneFrame
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 768px) 16vw, 30vw"
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (tile.kind === "mark") {
    return (
      <div className="absolute inset-0 flex items-center justify-center pb-[12%]">
        <div className={cn("w-[42%] max-w-[15rem]", HOVER_ZOOM)}>
          <CoinMark shot={shot} sizes="(min-width: 768px) 16vw, 40vw" />
        </div>
      </div>
    );
  }

  if (tile.kind === "cutout") {
    return (
      <>
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(55%_45%_at_30%_45%,rgb(var(--lv-glow)/0.55),transparent_70%)]"
        />
        <div className={cn("absolute inset-x-0 bottom-0 top-[6%]", HOVER_ZOOM)}>
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 768px) 30vw, 90vw"
            className="object-contain object-bottom"
          />
        </div>
      </>
    );
  }

  if (tile.kind === "range") {
    return (
      <div className="absolute inset-0 grid grid-cols-3 gap-px">
        {tile.shots.map((item, index) => (
          <div key={item.src} className="relative overflow-hidden">
            <div
              className={cn("absolute inset-0", HOVER_ZOOM)}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 16vw, 30vw"
                className="object-cover object-[50%_55%]"
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("absolute inset-0", HOVER_ZOOM)}>
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes="(min-width: 768px) 62vw, 90vw"
        className="object-cover"
        style={{ objectPosition: tile.position ?? "50% 50%" }}
      />
    </div>
  );
};

/* Every angle: the pages, the phone, the brand moments and the product, in a bento grid. */
const AngleGallery: FC<{
  domain: string;
  gallery: Showcase["gallery"];
  variant: number;
}> = ({ domain, gallery, variant }): ReactNode => {
  return (
    <div className="shell relative mt-24 md:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal y={16}>
            <SectionLabel label="Every angle" />
          </Reveal>
          <SplitReveal
            as="h3"
            text={gallery.heading}
            accents={gallery.accents}
            className="mt-6 max-w-[18ch] text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          />
        </div>
        <Reveal delay={0.15}>
          <p className="max-w-sm leading-relaxed text-bone/65">
            {gallery.intro}
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-x-4 gap-y-14 md:mt-16 md:grid-cols-12 md:gap-y-16">
        {gallery.tiles.map((tile, index) => (
          <AngleTile
            key={tile.label}
            label={tile.label}
            caption={tile.caption}
            delay={index % 2 ? 0.1 : 0}
            speed={TILE_SPEED[index]}
            index={index}
            variant={variant}
            className={TILE_LAYOUT[index]}
          >
            <TileContent tile={tile} domain={domain} />
          </AngleTile>
        ))}
      </div>
    </div>
  );
};

/* The project's number, huge and outlined behind its header, drifting faster than the text for depth. */
const GhostIndex: FC<{ index: string; flip: boolean }> = ({
  index,
  flip,
}): ReactNode => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [180, -240]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    flip ? [8, -5] : [-8, 5],
  );
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute -right-[3vw] top-0 h-[80vh]"
    >
      <motion.span
        /* DXL CHANGE: naya font (sirf ye ek line) */ className="type-outline block whitespace-nowrap font-heading text-[clamp(6rem,15vw,16rem)] font-semibold leading-none tracking-[-0.06em] [--outline-color:rgb(var(--lv-glow)/0.4)] [--outline-width:1.5px] will-change-transform"
        style={{ y, rotate, opacity }}
      >
        {index}
      </motion.span>
    </div>
  );
};

/*
 * The live client project on the work page: header with a live link, the layered device stage,
 * the story beside the launched programme and the client palette, then every angle and a tape.
 */
export const LiveShowcase: FC<LiveShowcaseProps> = ({
  study,
  variant = 0,
}): ReactNode => {
  const showcase = SHOWCASES[study.slug];

  if (!study.live || !showcase) return null;

  const { live } = study;
  const domain = live.domain ?? "";

  return (
    <section
      id={study.slug}
      className="theme-dark relative scroll-mt-24 overflow-x-clip border-t border-border py-20 md:py-32"
      style={
        {
          "--lv-glow": showcase.theme.glow,
          "--lv-ice": showcase.theme.ice,
          "--lv-deep": showcase.theme.deep,
          "--lv-tile": showcase.theme.tile,
        } as CSSProperties
      }
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[90vh] w-[120vw] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(var(--lv-glow)/0.22),transparent_70%)]"
      />

      <GhostIndex index={study.name} flip={variant % 2 === 1} />

      <Parallax offset={45}>
        <div className="shell relative flex flex-wrap items-end justify-between gap-10">
          <div>
            <Reveal y={16}>
              <div className="flex flex-wrap items-center gap-4">
                <SectionLabel label={projectLabel(study)} />
                <span className="flex items-center gap-2 border border-ignition/40 bg-ignition/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-bone">
                  <LiveDot />
                  {live.status ?? `Launched ${live.year}`}
                </span>
              </div>
            </Reveal>

            <SplitReveal
              as="h2"
              text={study.name}
              className="mt-7 text-[clamp(3.2rem,9vw,9rem)] max-[399px]:text-[12.8vw] font-semibold leading-[0.88] tracking-[-0.055em]"
            />

            <Reveal delay={0.1}>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
                {study.sector}
                {" / "}
                {study.location}
              </p>
            </Reveal>
          </div>

          {live.url && (
            <Reveal delay={0.2}>
              <ButtonLink href={live.url} size="lg" magnetic cursor="Open site">
                {`Visit ${domain}`}
              </ButtonLink>
            </Reveal>
          )}
        </div>
      </Parallax>

      <ShowcaseStage domain={domain} showcase={showcase} variant={variant} />

      <div className="shell relative mt-20 grid grid-cols-1 gap-14 md:mt-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal blur>
            <p className="border-l-2 border-ignition pl-5 text-xl leading-snug text-bone md:text-2xl">
              {study.brief}
            </p>
          </Reveal>

          <dl className="mt-12 grid gap-10">
            <Reveal>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ignition">
                The brief
              </dt>
              <dd className="mt-3 text-lg leading-relaxed text-bone/70">
                {study.challenge}
              </dd>
            </Reveal>

            <Reveal>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ignition">
                What we built
              </dt>
              <dd>
                <Stagger
                  as="ul"
                  interval={0.08}
                  className="mt-4 border-t border-border"
                >
                  {study.approach.map((item, index) => (
                    <StaggerItem
                      key={item}
                      as="li"
                      x={-16}
                      y={0}
                      className="group/item group/focus relative flex items-start gap-4 border-b border-border py-4 transition-colors duration-300 hover:bg-bone/[0.03]"
                    >
                      <FocusProbe />
                      <span className="mt-1 font-mono text-[11px] text-ignition">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed text-bone/85 transition-transform duration-500 group-hover/item:translate-x-1 max-lg:group-data-[focus=on]/focus:translate-x-1 max-lg:group-data-[focus=on]/focus:text-bone">
                        {item}
                      </span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </dd>
            </Reveal>

            <Reveal>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ignition">
                Scope
              </dt>
              <dd>
                <Stagger interval={0.06} className="mt-4 flex flex-wrap gap-2">
                  {study.scope.map((item) => (
                    <StaggerItem
                      key={item}
                      y={14}
                      className="border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone/80 transition-colors duration-300 hover:border-ignition hover:text-bone"
                    >
                      {item}
                    </StaggerItem>
                  ))}
                </Stagger>
              </dd>
            </Reveal>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <dl className="chamfer grid grid-cols-2 gap-px bg-border [--chamfer:18px]">
                <div className="col-span-2 bg-graphite p-5 md:p-6">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Client
                  </dt>
                  <dd className="mt-2 text-lg font-medium text-bone">
                    {live.client}
                  </dd>
                </div>
                {(live.year || live.url) && (
                  <div className="bg-graphite p-5 md:p-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                      {live.year ? "Year" : "Status"}
                    </dt>
                    <dd className="mt-2 text-lg font-medium text-bone">
                      {live.year ?? live.status}
                    </dd>
                  </div>
                )}
                <div
                  className={cn(
                    "bg-graphite p-5 md:p-6",
                    !live.year && !live.url && "col-span-2",
                  )}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    {live.url ? "Live at" : "City"}
                  </dt>
                  <dd className="mt-2">
                    {live.url ? (
                      <a
                        href={live.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-lg font-medium text-bone transition-colors duration-300 hover:text-ignition"
                      >
                        {domain}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 transition-transform duration-500 group-hover:rotate-45"
                        />
                      </a>
                    ) : (
                      <span className="text-lg font-medium text-bone">
                        {study.location}
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-ignition">
                {showcase.factsTitle}
              </p>
            </Reveal>

            <Stagger
              interval={0.08}
              className="mt-4 grid grid-cols-2 gap-px bg-border"
            >
              {showcase.facts.map((item) => (
                <StaggerItem
                  key={item.unit}
                  y={20}
                  className="group bg-void p-5 md:p-6"
                >
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span
                      /* DXL CHANGE: naya font (sirf ye ek line) */ className="font-heading text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.05em] text-bone transition-colors duration-500 group-hover:text-ignition"
                    >
                      {item.value}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
                      {item.unit}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-snug text-bone/60">
                    {item.label}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>

            <PaletteStrip palette={study.palette} />

            <Reveal className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ignition">
                Disciplines
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {study.services.map((slug) => {
                  const service = getService(slug);

                  if (!service) return null;

                  return (
                    <TransitionLink
                      key={slug}
                      href={`/services/${slug}`}
                      className="text-bone underline decoration-bone/30 underline-offset-[6px] transition-colors duration-300 hover:text-ignition hover:decoration-ignition"
                    >
                      {service.title}
                    </TransitionLink>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <AngleGallery
        domain={domain}
        gallery={showcase.gallery}
        variant={variant}
      />
    </section>
  );
};

/* The client colour a live project's showcase glows with, as an "r g b" triple, for other sections to reuse. */
export const getShowcaseGlow = (slug: WorkStudySlug): string | null => {
  return SHOWCASES[slug]?.theme.glow ?? null;
};

/* What the scroll interlude before a live project shows: its colours, whether it is a site, brand or app, and the stage's main screen as the cover. */
export const getShowcaseInterlude = (
  slug: WorkStudySlug,
): {
  theme: Showcase["theme"];
  kind: NonNullable<Showcase["kind"]>;
  cover: Shot;
} | null => {
  const showcase = SHOWCASES[slug];

  if (!showcase) return null;

  return {
    theme: showcase.theme,
    kind: showcase.kind ?? "site",
    cover: showcase.stage.main,
  };
};
