import type { CSSProperties, FC, PointerEvent, ReactNode } from "react";
import type { MotionValue } from "motion/react";

import { useCallback, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGalleryScroll } from "@/hooks/use-gallery-scroll";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ButtonLink } from "@/components/generals/button-link";
import { Asterisk } from "@/components/generals/logo";
import { GalleryPanel } from "@/components/landing/gallery-panel";
import { allWork, workGlow } from "@/constants/work";

import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface CurrentProps {
  current: MotionValue<number>;
}

const pad = (value: number): string => String(value).padStart(2, "0");

/* Renders the component that calls it, and nothing around it, when the project in focus changes. */
const useCurrent = (current: MotionValue<number>): number => {
  const subscribe = useCallback(
    (notify: () => void) => current.on("change", notify),
    [current],
  );

  return useSyncExternalStore(
    subscribe,
    () => current.get(),
    () => 0,
  );
};

/*
 * The labels that change with the project are all on the page from the start, stacked in one spot. A
 * change only switches classes, so nothing is added, removed or measured in the middle of a scroll.
 */
const SWAP =
  "[grid-area:1/1] transition-[translate,opacity,visibility] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]";

/* A light in the client's colour behind the cards. */
const Glow: FC<CurrentProps> = ({ current }): ReactNode => {
  const active = useCurrent(current);

  return allWork.map((study, index) => (
    <div
      key={study.slug}
      className={cn(
        "absolute left-[3.8%] top-[5.6%] h-[84%] w-[92.4%] transition-[opacity,visibility] duration-550 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity]",
        index !== active && "invisible opacity-0",
      )}
      style={{
        background: `radial-gradient(closest-side, rgb(${workGlow[study.slug]} / 0.24), transparent)`,
      }}
    />
  ));
};

/* The project's name, huge and outlined. */
const BackdropName: FC<CurrentProps> = ({ current }): ReactNode => {
  const active = useCurrent(current);

  return allWork.map((study, index) => (
    <span
      key={study.slug}
      /* DXL CHANGE: naya font (sirf ye ek line) */ className={cn(
        SWAP,
        "type-outline block select-none whitespace-nowrap pl-[6vw] font-heading text-[17vw] font-semibold uppercase leading-[0.85] tracking-[-0.06em] will-change-transform [--outline-width:1px]",
        index < active && "invisible -translate-y-2/5 opacity-0",
        index > active && "invisible translate-y-2/5 opacity-0",
      )}
      style={
        {
          "--outline-color": `rgb(${workGlow[study.slug]} / 0.16)`,
        } as CSSProperties
      }
    >
      {study.name}
    </span>
  ));
};

const Sector: FC<CurrentProps> = ({ current }): ReactNode => {
  const active = useCurrent(current);

  return allWork.map((study, index) => (
    <p
      key={study.slug}
      className={cn(
        SWAP,
        index < active && "invisible -translate-y-full opacity-0",
        index > active && "invisible translate-y-full opacity-0",
      )}
    >
      {study.sector}
    </p>
  ));
};

/* A two digit counter: a strip of all the numbers that rolls to the one in focus. */
const RollingCounter: FC<CurrentProps> = ({ current }): ReactNode => {
  const active = useCurrent(current);

  return (
    <p
      aria-hidden
      className="flex items-baseline gap-2 font-mono uppercase tracking-[0.2em] text-ash"
    >
      <span className="relative inline-flex h-[2.6rem] w-[3.4rem] overflow-hidden text-[2.4rem] font-semibold leading-none tracking-[-0.04em] text-bone max-lg:h-8 max-lg:w-10 max-lg:text-[1.8rem]">
        <span
          className="absolute inset-x-0 top-0 h-full transition-[translate] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ translate: `0 ${active * -100}%` }}
        >
          {allWork.map((study, index) => (
            <span key={study.slug} className="block h-full">
              {pad(index + 1)}
            </span>
          ))}
        </span>
      </span>
      <span className="text-[11px]">{`/ ${pad(allWork.length)}`}</span>
    </p>
  );
};

/* The line under the pinned gallery: a marker where each project comes into focus and a button that jumps to it. */
const ProjectNav: FC<CurrentProps & { onSelect: (index: number) => void }> = ({
  current,
  onSelect,
}): ReactNode => {
  const active = useCurrent(current);

  return (
    <>
      <div className="relative h-px w-full bg-bone/15">
        <span className="absolute inset-0 origin-left bg-ignition gallery-layer [--layer:gallery-bar]" />
        {allWork.map((study, index) => (
          <span
            key={study.slug}
            aria-hidden
            className={cn(
              "absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border transition-colors duration-500",
              index <= active
                ? "border-ignition bg-ignition"
                : "border-bone/30 bg-void",
            )}
            style={{ left: `var(--at-${index}, ${index * 15.5}%)` }}
          />
        ))}
      </div>

      <nav aria-label="Projects" className="mt-4 flex justify-between gap-4">
        {allWork.map((study, index) => (
          <button
            key={study.slug}
            type="button"
            onClick={() => onSelect(index)}
            aria-current={index === active ? "true" : undefined}
            className={cn(
              "group relative flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 after:absolute after:-inset-x-2 after:-inset-y-3.5",
              index === active ? "text-bone" : "text-ash hover:text-bone",
            )}
          >
            {study.name}
          </button>
        ))}
      </nav>
    </>
  );
};

/* Below lg a mouse cannot swipe, so it gets a button for each direction instead of the hint. */
const StepButtons: FC<CurrentProps & { onSelect: (index: number) => void }> = ({
  current,
  onSelect,
}): ReactNode => {
  const active = useCurrent(current);
  const step =
    "flex size-11 items-center justify-center border border-bone/20 text-bone transition-colors duration-300 hover:border-ignition hover:text-ignition disabled:opacity-30";

  return (
    <div className="hidden gap-2 pointer-fine:flex">
      <button
        type="button"
        aria-label="Previous project"
        disabled={active === 0}
        onClick={() => onSelect(active - 1)}
        className={step}
      >
        <ArrowLeft aria-hidden className="size-4" />
      </button>
      <button
        type="button"
        aria-label="Next project"
        disabled={active === allWork.length - 1}
        onClick={() => onSelect(active + 1)}
        className={step}
      >
        <ArrowRight aria-hidden className="size-4" />
      </button>
    </div>
  );
};

/*
 * Selected work. From lg up the section pins while scrolling slides a track of layered project
 * panels sideways: every layer of a panel moves at its own speed, the panel in focus opens to full
 * size, the stage glows in that client's colour and its name drifts huge behind the track, and the
 * pointer tilts the whole stage. A chip per project jumps straight to it. Below lg it is a snap
 * carousel with the same layered parallax driven by the swipe.
 */
export const WorkGallery: FC = (): ReactNode => {
  const reduce = useReducedMotion();
  const {
    wrapRef,
    trackRef,
    shieldRef,
    current,
    swipeProgress,
    goTo,
    handleFocus,
    handleWheel,
    handleShieldClick,
  } = useGalleryScroll();

  /* The pointer leans the stage: the backdrop name and the glow drift against it. */
  const pointerX = useSpring(0, { stiffness: 50, damping: 18 });
  const pointerY = useSpring(0, { stiffness: 50, damping: 18 });
  const wordPointer = useTransform(pointerX, [-1, 1], [50, -50]);
  const glowX = useTransform(pointerX, [-1, 1], [-120, 120]);
  const glowY = useTransform(pointerY, [-1, 1], [-70, 70]);

  const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduce) return;

    const rect = event.currentTarget.getBoundingClientRect();

    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={wrapRef}
      className="relative mt-16 md:mt-24 lg:mt-10 lg:h-[320vh] lg:[view-timeline:--gallery_block]"
    >
      <div
        className="relative lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-clip"
        onPointerMove={handlePointer}
        onPointerLeave={resetPointer}
        onWheel={handleWheel}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ x: glowX, y: glowY }}
        >
          <Glow current={current} />
        </motion.div>

        <div
          aria-hidden
          className="blueprint-grid edge-fade-radial pointer-events-none absolute inset-0 hidden opacity-40 lg:block"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[9%] hidden motion-safe:gallery-layer [--layer:gallery-word] lg:block"
        >
          <motion.div
            className="grid will-change-transform"
            style={{ x: wordPointer }}
          >
            <BackdropName current={current} />
          </motion.div>
        </div>

        <div className="shell relative z-10 hidden items-center justify-between pb-6 lg:flex">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ash">
            <span className="relative block h-px w-12 overflow-hidden bg-bone/15">
              <span className="absolute inset-0 origin-left animate-build-x bg-ignition" />
            </span>
            Keep scrolling to explore
            <ArrowRight aria-hidden className="size-4 text-ignition" />
          </p>

          <div className="relative grid h-4 min-w-48 overflow-hidden text-center font-mono text-[11px] uppercase tracking-[0.22em] text-bone/80">
            <Sector current={current} />
          </div>

          <RollingCounter current={current} />
        </div>

        <div
          className="relative"
          onDragStart={(event) => event.preventDefault()}
        >
          <div
            ref={shieldRef}
            aria-hidden
            className="absolute inset-0 z-30 hidden"
            onClick={handleShieldClick}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[5vw] bg-linear-to-r from-void to-transparent lg:block"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[5vw] bg-linear-to-l from-void to-transparent lg:block"
          />
          <div
            ref={trackRef}
            className="no-scrollbar shell relative flex max-lg:snap-x max-lg:snap-mandatory max-lg:gap-4 max-lg:overflow-x-auto max-lg:scroll-pl-[clamp(1.25rem,4vw,3rem)] max-lg:pb-2 max-lg:pt-2 lg:w-max lg:max-w-none lg:flex-row lg:items-center lg:gap-[7vw] lg:pb-4 lg:pl-[calc(50vw-min(23vw,350px,calc((100svh-400px)*0.75)))] lg:pr-[max(10vw,calc(43vw-min(23vw,350px,calc((100svh-400px)*0.75))-min(34vw,460px)))] lg:pt-[6vh] max-lg:overscroll-x-contain max-lg:[scroll-timeline:--gallery_inline] lg:gallery-layer lg:[--layer:gallery-track]"
            onFocus={handleFocus}
          >
            {allWork.map((study, index) => (
              <GalleryPanel key={study.slug} study={study} index={index} />
            ))}

            <div
              data-pausable
              className="flex shrink-0 flex-col items-start justify-center gap-8 border-l border-border pl-6 lg:[@media(max-height:680px)]:gap-4 max-lg:w-[84vw] max-lg:max-w-130 max-lg:snap-start lg:w-[min(34vw,460px)] lg:pl-12"
            >
              <Asterisk className="size-12 animate-spin-slow text-ignition lg:[@media(max-height:680px)]:size-8" />
              <SplitReveal
                as="h3"
                text={"Your brief,\nnext."}
                accents={{ next: "text-ignition" }}
                className="text-[clamp(2.6rem,4.6vw,4.6rem)] font-semibold leading-[0.92] tracking-tighter"
              />
              <p className="max-w-sm leading-relaxed text-bone/65">
                DXL Academy and Mandarin Kitchen in Karachi, Lanka Coffee in the
                Netherlands, Axelerate in Dubai and the PGBX gold app. The next
                launch could be yours, scoped and quoted after a short call.
              </p>
              <ButtonLink href="/contact" size="lg" magnetic>
                Start a project
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="shell relative mt-8 flex items-center gap-5 lg:hidden">
          <RollingCounter current={current} />
          <div className="relative h-px flex-1 bg-bone/15">
            <motion.span
              className="absolute inset-0 origin-left bg-ignition will-change-transform"
              style={{ scaleX: swipeProgress }}
            />
          </div>
          <StepButtons current={current} onSelect={goTo} />
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ash pointer-fine:hidden">
            Swipe
            <ArrowRight
              aria-hidden
              className="size-4 animate-nudge text-ignition"
            />
          </p>
        </div>

        <div className="shell relative z-10 mt-6 hidden lg:block">
          <ProjectNav current={current} onSelect={goTo} />
        </div>
      </div>
    </div>
  );
};
