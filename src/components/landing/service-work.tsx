import type { FC, ReactNode } from "react";
import type { ServiceSlug } from "@/types";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/*
 * Real client work for each service card on the home page, in place of drawn placeholders.
 * Every tile names the project it comes from.
 */

interface Tile {
  src: string;
  name: string;
}

const Label: FC<{ name: string; className?: string }> = ({
  name,
  className,
}): ReactNode => (
  <span
    className={cn(
      "absolute bottom-2 left-2 z-10 bg-void/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone backdrop-blur-sm md:text-[10px]",
      className,
    )}
  >
    {name}
  </span>
);

/* Websites: three live sites in browser windows, stacked. */
const SITES: (Tile & { domain: string })[] = [
  {
    src: "/images/work/axelerate/desktop-home.png",
    name: "Axelerate Engineering",
    domain: "axelerate-axe.com",
  },
  {
    src: "/images/work/lanka-coffee/desktop-home.png",
    name: "Lanka Coffee",
    domain: "lanka-coffee.com",
  },
  {
    src: "/images/work/dxl-academy/desktop-home.png",
    name: "DXL Academy",
    domain: "dxl.academy",
  },
];

const WebWork: FC = (): ReactNode => (
  <div className="relative h-full w-full">
    {SITES.map((site, index) => (
      <motion.div
        key={site.name}
        className="absolute overflow-hidden border border-bone/15 bg-void shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
        style={{
          left: `${index * 9}%`,
          top: `${index * 13}%`,
          width: "82%",
          height: "62%",
          zIndex: index,
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.8,
          delay: index * 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <div className="flex items-center gap-2 border-b border-bone/10 px-3 py-2">
          <span className="size-1.5 bg-ignition" />
          <span className="size-1.5 bg-bone/30" />
          <span className="size-1.5 bg-bone/30" />
          <span className="ml-2 truncate font-mono text-[9px] text-bone/50">
            {site.domain}
          </span>
        </div>
        <div className="relative h-full">
          <Image
            src={site.src}
            alt=""
            fill
            sizes="(min-width: 768px) 40vw, 80vw"
            className="object-cover object-top"
          />
        </div>
        <Label name={site.name} className="bottom-10" />
      </motion.div>
    ))}
  </div>
);

/* Apps: the PGBX app, three screens fanned out. */
const PHONES: string[] = [
  "/images/work/pgbx/mobile-splash.png",
  "/images/work/pgbx/mobile-rates.png",
  "/images/work/pgbx/mobile-services.png",
];

const AppsWork: FC = (): ReactNode => (
  <div className="relative flex h-full w-full items-center justify-center">
    {PHONES.map((src, index) => {
      const offset = index - 1;

      return (
        <motion.div
          key={src}
          className="absolute aspect-375/812 h-[88%] overflow-hidden rounded-[22px] border-[5px] border-void bg-void shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)]"
          style={{ zIndex: index === 1 ? 2 : 1 }}
          initial={{ opacity: 0, x: 0, rotate: 0 }}
          whileInView={{
            opacity: 1,
            x: `${offset * 62}%`,
            rotate: offset * 7,
            scale: index === 1 ? 1 : 0.9,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image src={src} alt="" fill sizes="240px" className="object-cover" />
        </motion.div>
      );
    })}
    <span className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2 bg-void px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone">
      PGBX, gold and silver app
    </span>
  </div>
);

/* Social: two columns of real posts drifting past each other, like a feed. */
const POSTS: Tile[][] = [
  [
    { src: "/images/work/burger-cult/02.webp", name: "Burger Cult" },
    { src: "/images/work/archives/06.webp", name: "Archives" },
    {
      src: "/images/work/breakout/cafe-sol-look.png",
      name: "Breakout Pakistan",
    },
  ],
  [
    { src: "/images/work/archives/01.webp", name: "Archives" },
    { src: "/images/work/burger-cult/06.webp", name: "Burger Cult" },
    { src: "/images/work/archives/02.webp", name: "Archives" },
  ],
  [
    { src: "/images/work/burger-cult/03.webp", name: "Burger Cult" },
    { src: "/images/work/archives/08.webp", name: "Archives" },
    { src: "/images/work/breakout/gate-24.png", name: "Breakout Pakistan" },
  ],
];

const SocialWork: FC = (): ReactNode => (
  <div className="relative grid h-full w-full grid-cols-3 gap-2 overflow-hidden md:gap-3">
    {POSTS.map((column, index) => (
      <div
        key={index}
        className={cn(
          "flex flex-col gap-2 md:gap-3",
          index % 2 ? "animate-feed-down" : "animate-feed-up",
        )}
        style={{ animationDuration: `${16 + index * 3}s` }}
      >
        {column.map((post) => (
          <div
            key={post.src}
            className="relative aspect-4/5 shrink-0 overflow-hidden bg-void"
          >
            <Image
              src={post.src}
              alt=""
              fill
              sizes="(min-width: 768px) 15vw, 30vw"
              className="object-cover"
            />
            <Label name={post.name} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

/* Ecommerce: the Kartz store, with the mobile product page and instalment screen in front. Aspect is each capture's own width over height. */
const STORE_PHONES: { src: string; aspect: string }[] = [
  { src: "/images/work/kartz/mobile-product.webp", aspect: "402/807" },
  { src: "/images/work/kartz/mobile-plan.webp", aspect: "375/812" },
];

/*
 * Every screen keeps the shape of its capture, so nothing is cut off. The sizes come from both sides
 * of the container, which is wide on the service page and close to square on the home card.
 */
const StoreWork: FC = (): ReactNode => (
  <div className="relative h-full w-full @container-size">
    <motion.div
      className="absolute left-0 top-[2%] w-[min(96cqw,136cqh)] overflow-hidden border border-bone/15 bg-void shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-2 border-b border-bone/10 px-3 py-2">
        <span className="size-1.5 bg-ignition" />
        <span className="size-1.5 bg-bone/30" />
        <span className="size-1.5 bg-bone/30" />
        <span className="ml-2 truncate font-mono text-[9px] text-bone/50">
          kartzpk.com
        </span>
      </div>
      <div className="relative aspect-1439/762">
        <Image
          src="/images/work/kartz/desktop-home.webp"
          alt=""
          fill
          sizes="(min-width: 768px) 55vw, 90vw"
          className="object-cover"
        />
      </div>
    </motion.div>

    {STORE_PHONES.map(({ src, aspect }, index) => (
      <motion.div
        key={src}
        className="absolute box-content h-[min(52cqh,80cqw)] overflow-hidden rounded-[18px] border-4 border-void bg-void shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)]"
        style={{
          aspectRatio: aspect,
          right: `min(${index * 28}cqh, ${index * 43}cqw)`,
          bottom: `${index * 8}%`,
          zIndex: 2 + index,
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.9,
          delay: 0.2 + index * 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <Image src={src} alt="" fill sizes="200px" className="object-cover" />
      </motion.div>
    ))}
    <span className="absolute bottom-0 left-0 z-10 bg-void px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone">
      Kartz, online store
    </span>
  </div>
);

/* AI: an illustrative assistant conversation feeding an automated workflow. Sample wording, not client work. */
const CHAT: { from: "user" | "ai"; text: string }[] = [
  { from: "user", text: "Where is my order?" },
  { from: "ai", text: "It left our warehouse today and arrives Thursday." },
  { from: "user", text: "Can I change the address?" },
  { from: "ai", text: "Done. I have updated it and told the courier." },
];

const FLOW: string[] = ["Message", "Assistant", "Systems"];

/* Sized from the container's smaller side, so the conversation fits both the wide service frame and the home card. */
const AiWork: FC = (): ReactNode => (
  <div className="flex h-full w-full items-center justify-center @container-size">
    <div className="flex w-[min(86cqw,150cqmin)] flex-col gap-[3cqmin] border border-bone/15 bg-void/60 p-[3.6cqmin]">
      <div className="flex items-center justify-between border-b border-bone/10 pb-[2.4cqmin] font-mono text-[max(9px,1.9cqmin)] uppercase tracking-[0.16em] text-bone/60">
        <span className="flex items-center gap-[1.2cqmin]">
          <span
            aria-hidden
            className="size-[1.4cqmin] rounded-full bg-ignition"
          />
          Support assistant
        </span>
        <span>Online</span>
      </div>

      <div className="flex flex-col gap-[2cqmin]">
        {CHAT.map((line, index) => (
          <motion.p
            key={line.text}
            className={cn(
              "max-w-[74%] px-[2.4cqmin] py-[1.6cqmin] text-[max(11px,2.6cqmin)] leading-snug",
              line.from === "user"
                ? "self-start bg-bone/10 text-bone"
                : "self-end bg-ignition text-void",
            )}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.6,
              delay: index * 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line.text}
          </motion.p>
        ))}
      </div>

      <div className="flex items-center gap-[1.4cqmin] border-t border-bone/10 pt-[2.4cqmin] font-mono text-[max(9px,1.8cqmin)] uppercase tracking-widest text-bone/70">
        {FLOW.map((step, index) => (
          <span key={step} className="flex items-center gap-[1.4cqmin]">
            <span className="whitespace-nowrap border border-bone/25 px-[1.8cqmin] py-[1cqmin]">
              {step}
            </span>
            {index < FLOW.length - 1 && (
              <span aria-hidden className="h-px w-[3cqmin] bg-ignition" />
            )}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/* Brand identity: a wall of identities, one large and four around it. */
const MARKS: (Tile & { area: string })[] = [
  {
    src: "/images/work/mandarin-kitchen/meow.png",
    name: "Mandarin Kitchen",
    area: "col-span-2 row-span-2",
  },
  { src: "/images/work/burger-cult/01.webp", name: "Burger Cult", area: "" },
  {
    src: "/images/work/breakout/passenger-approved.png",
    name: "Breakout Pakistan",
    area: "",
  },
  {
    src: "/images/work/concrete-chilli/02.webp",
    name: "Concrete Chilli",
    area: "",
  },
  { src: "/images/work/locate/01.webp", name: "Locate", area: "" },
];

const BrandWork: FC = (): ReactNode => (
  <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-2 md:gap-3">
    {MARKS.map((mark, index) => (
      <motion.div
        key={mark.src}
        className={cn(
          "group relative overflow-hidden bg-void",
          mark.area,
          index === 4 && "col-span-2",
        )}
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.7,
          delay: index * 0.08,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <Image
          src={mark.src}
          alt=""
          fill
          sizes="(min-width: 768px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <Label name={mark.name} />
      </motion.div>
    ))}
  </div>
);

interface ServiceWorkProps {
  slug: ServiceSlug;
  className?: string;
}

export const ServiceWork: FC<ServiceWorkProps> = ({
  slug,
  className,
}): ReactNode => {
  return (
    <div className={cn("overflow-hidden", className)}>
      {slug === "web" && <WebWork />}
      {slug === "apps" && <AppsWork />}
      {slug === "ecommerce" && <StoreWork />}
      {slug === "ai" && <AiWork />}
      {slug === "marketing" && <SocialWork />}
      {slug === "brand" && <BrandWork />}
    </div>
  );
};
