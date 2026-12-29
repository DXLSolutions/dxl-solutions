// DXL CHANGE: ArrowUpRight aur projectLabel ki 2 import lines yahan se hatayi (kuch add nahi hua)
import type { CSSProperties, FC, ReactNode } from "react";
import type { WorkStudy } from "@/types";

import Image from "next/image";
import { Tilt } from "@/components/motion/tilt";
import { RollText } from "@/components/motion/roll-text";
import { PointerGlow } from "@/components/motion/pointer-glow";
import { TransitionLink } from "@/components/motion/page-transition";
import { StudyMockup } from "@/components/landing/work-mockups";
import { BrowserFrame, PhoneFrame } from "@/components/landing/device-frames";
import { workGlow } from "@/constants/work";

/*
 * How wide the pictures are shown: their share of the card, whose own width is the smallest of three
 * limits (see the article's classes). `vw` alone would load far too big a file on a large monitor.
 */
const PHOTO_SIZES =
  "(min-width: 1024px) min(67vw, 1020px, calc((100vh - 400px) * 2.18)), min(122vw, 757px)";
const BROWSER_SIZES =
  "(min-width: 1024px) min(33.2vw, 504px, calc((100vh - 400px) * 1.08)), min(60.5vw, 375px)";
const SHOT_SIZES = "(min-width: 1024px) min(21vw, 314px), min(45vw, 235px)";

interface GalleryPanelProps {
  study: WorkStudy;
  /* The card's place on the track. */
  index: number;
}

/*
 * One project on the home gallery, built in layers that each travel at their own speed as the
 * track moves: the photo drifting inside its frame, and a floating
 * screen in front. The project in focus opens to full size and its name rises out of a mask; the
 * ones beside it shrink and turn toward the middle.
 *
 * None of that is done here: each `gallery-layer` names its keyframes in globals.css and the browser
 * plays them with the scroll. The card renders once and no script runs for it while the gallery moves.
 */
export const GalleryPanel: FC<GalleryPanelProps> = ({
  study,
  index,
}): ReactNode => {
  const nameId = `gallery-${study.slug}`;
  /* useGalleryScroll measures the real positions. Until then the cards are taken to be evenly spread. */
  const style = {
    "--accent": workGlow[study.slug],
    "--at": `var(--at-${index}, ${index * 15.5}%)`,
    "--step": "var(--gallery-step, 15.5%)",
  } as CSSProperties;

  return (
    <article
      data-gallery-card
      className="group/view relative w-[84vw] max-w-130 shrink-0 snap-start motion-safe:gallery-layer [--layer:gallery-card-swipe] [--reach:1] lg:w-[min(46vw,700px,calc((100svh-400px)*1.5))] lg:max-w-none lg:[--layer:gallery-card]"
      style={style}
    >
      <TransitionLink
        href={`/work#${study.slug}`}
        aria-labelledby={nameId}
        aria-describedby={`${nameId}-brief`}
        data-cursor="View project"
        className="group relative block"
      >
        <Tilt className="relative z-10" max={4}>
          <div className="chamfer relative aspect-3/2 [--chamfer:22px]">
            {/* The artwork is lit for a dark stage, so it keeps its night colours in the light theme too. */}
            <div className="theme-dark absolute inset-0 overflow-hidden bg-graphite">
              <div aria-hidden className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0">
                  {study.screens && (
                    <div className="absolute inset-0 bg-[radial-gradient(85%_75%_at_50%_0%,rgb(var(--accent)/0.6),#03120a_78%)]">
                      <div
                        aria-hidden
                        className="blueprint-grid edge-fade-radial absolute inset-0 opacity-30"
                      />
                      <div className="absolute bottom-[-26%] left-[20%] w-[21%] motion-safe:gallery-layer [--layer:gallery-side-phone]">
                        <div className="rotate-[-8deg] transition-[translate,rotate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-3 group-hover:-rotate-12 max-lg:group-data-[view=on]/view:-translate-x-3">
                          <PhoneFrame
                            src={study.screens.left}
                            alt=""
                            sizes="(min-width: 1024px) 10vw, 18vw"
                          />
                        </div>
                      </div>
                      <div className="absolute bottom-[-26%] right-[20%] w-[21%] motion-safe:gallery-layer [--layer:gallery-side-phone]">
                        <div className="rotate-[8deg] transition-[translate,rotate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:rotate-12 max-lg:group-data-[view=on]/view:translate-x-3">
                          <PhoneFrame
                            src={study.screens.right}
                            alt=""
                            sizes="(min-width: 1024px) 10vw, 18vw"
                          />
                        </div>
                      </div>
                      <div className="absolute bottom-[-18%] left-1/2 w-[25%] -translate-x-1/2 motion-safe:gallery-layer [--layer:gallery-browser]">
                        <div className="transition-[translate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 max-lg:group-data-[view=on]/view:-translate-y-4">
                          <PhoneFrame
                            src={study.screens.front}
                            alt=""
                            sizes="(min-width: 1024px) 12vw, 22vw"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  {!study.screens &&
                    (study.cover ? (
                      <div className="absolute inset-0 bg-[radial-gradient(85%_75%_at_45%_0%,rgb(var(--accent)/0.55),#05060b_78%)]">
                        <div
                          aria-hidden
                          className="blueprint-grid edge-fade-radial absolute inset-0 opacity-30"
                        />
                        <div className="absolute left-[7%] top-[11%] w-[72%] motion-safe:gallery-layer [--layer:gallery-browser]">
                          <div className="transition-[translate,scale] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.03] max-lg:group-data-[view=on]/view:-translate-y-2">
                            <BrowserFrame
                              src={study.cover.desktop}
                              alt=""
                              domain={study.cover.domain}
                              aspect={study.cover.aspect}
                              sizes={BROWSER_SIZES}
                            />
                          </div>
                        </div>
                        <div className="absolute bottom-[-20%] right-[8%] w-[21%] motion-safe:gallery-layer [--layer:gallery-phone]">
                          <div className="rotate-[4deg] transition-[translate,rotate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-5 group-hover:rotate-0 max-lg:group-data-[view=on]/view:-translate-y-5">
                            <PhoneFrame
                              src={study.cover.mobile}
                              alt=""
                              sizes="(min-width: 1024px) 10vw, 22vw"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-y-[-6%] inset-x-[-20%] motion-safe:gallery-layer [--layer:gallery-photo]">
                        <Image
                          src={study.photo.src}
                          alt={study.photo.alt}
                          fill
                          sizes={PHOTO_SIZES}
                          className="object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                          style={{
                            objectPosition: study.photo.position ?? "50% 50%",
                          }}
                        />
                      </div>
                    ))}
                </div>

                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-void/80 via-void/5 to-void/20"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_110%,rgb(var(--accent)/0.35),transparent_70%)] opacity-0 transition-opacity duration-350 group-hover:opacity-100 max-lg:group-data-[view=on]/view:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-bone/15 to-transparent opacity-0 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[420%] group-hover:opacity-100"
                />
                <PointerGlow size={420} color="rgb(var(--accent) / 0.28)" />
              </div>
              {/* DXL CHANGE: yahan se "Live project" badge aur arrow button ke 2 blocks hataye (kuch add nahi hua) */}
              <span className="absolute bottom-4 left-4 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/90">
                <span
                  aria-hidden
                  className="size-1.5 bg-[rgb(var(--accent))]"
                />
                {study.sector}
              </span>
            </div>
          </div>

          {study.screens?.mark && (
            <div
              aria-hidden
              data-pausable
              className="pointer-events-none absolute bottom-[8%] right-[6%] z-30 w-[18%] motion-safe:gallery-layer [--layer:gallery-shot] lg:bottom-[-6%] lg:right-[-3%] lg:w-[17%]"
            >
              <div className="relative aspect-square rounded-full shadow-[0_30px_50px_-10px_rgb(0_0_0/0.7)] transition-[translate,rotate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:rotate-20 max-lg:group-data-[view=on]/view:-translate-y-3">
                <span className="absolute inset-[-18%] animate-spin-slow rounded-full border border-dashed border-bone/25" />
                <Image
                  src={study.screens.mark}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 8vw, 18vw"
                  className="object-contain"
                />
              </div>
            </div>
          )}

          {!study.cover && !study.screens && (
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[6%] right-[5%] z-30 w-[40%] motion-safe:gallery-layer [--layer:gallery-shot] lg:bottom-[-7%] lg:right-[-5%]"
            >
              <div className="relative transition-[translate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 max-lg:group-data-[view=on]/view:-translate-y-3">
                {/* Drawn from a slightly smaller box, so the shadow also fills the two cut corners. */}
                <span className="absolute inset-1.5 shadow-[0_30px_50px_-4px_rgb(0_0_0/0.7)]" />
                <div className="chamfer relative aspect-4/3 overflow-hidden ring-1 ring-bone/10 [--chamfer:12px]">
                  <StudyMockup slug={study.slug} sizes={SHOT_SIZES} />
                </div>
              </div>
            </div>
          )}
        </Tilt>

        <div className="@container relative mt-6 lg:mt-10">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ash gallery-layer [--layer:gallery-text] [--reach:1]">
            <span
              aria-hidden
              className="-mr-6 h-px w-14 origin-left scale-x-[0.571] bg-bone/20 transition-[scale,background-color] duration-700 group-hover:scale-x-100 group-hover:bg-ignition"
            />
            <span className="transition-[translate] duration-700 group-hover:translate-x-6">
              {study.location}
            </span>
          </p>

          {/* The name cannot wrap, so 7.8cqw keeps the longest one inside a narrow card. */}
          <h3
            id={nameId}
            className="mt-3 overflow-hidden pb-1 text-[min(clamp(1.9rem,3vw,3.2rem),7.8cqw)] font-semibold leading-[1.02] tracking-[-0.045em]"
          >
            <span className="block transition-colors duration-300 group-hover:text-ignition max-lg:duration-700 max-lg:group-data-[view=on]/view:text-ignition lg:motion-safe:gallery-layer [--layer:gallery-name] [--reach:1]">
              <RollText text={study.name} snapBack />
            </span>
          </h3>

          <p
            id={`${nameId}-brief`}
            className="mt-2 line-clamp-2 max-w-lg leading-relaxed text-bone/60 gallery-layer [--layer:gallery-text] [--reach:1]"
          >
            {study.brief}
          </p>
        </div>
      </TransitionLink>
    </article>
  );
};
