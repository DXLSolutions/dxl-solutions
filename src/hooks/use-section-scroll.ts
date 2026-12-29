import type { RefObject } from "react";
import type { MotionValue } from "motion/react";

import { useEffect } from "react";
import { afterFrame } from "@/lib/after-frame";
import { useMotionValue } from "motion/react";

/*
 * Lighter versions of Motion's useScroll, for a long page with many sections. Motion measures every section
 * it follows on every frame of a scroll, on screen or not, and does so after the animations have moved, which
 * makes the browser work out the styles of the page twice. These read inside the scroll event, before anything
 * has moved, and only follow a section while it is near the screen.
 */

/* How far off screen a section starts to be followed. */
const NEAR = "200px 0px";

const EDGES: Record<string, number> = { start: 0, center: 0.5, end: 1 };

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

const parse = (offset: string): number[] =>
  offset.split(" ").map((edge) => EDGES[edge] ?? Number(edge));

interface SectionScrollOptions {
  target: RefObject<HTMLElement | null>;
  /* Where the progress begins and ends, written as in Motion: "start end" is the top of the section at the bottom of the screen. */
  offset: [string, string];
}

/* How far the page has scrolled through one section, from 0 to 1. */
export const useSectionScroll = ({
  target,
  offset: [begin, finish],
}: SectionScrollOptions): { scrollYProgress: MotionValue<number> } => {
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const section = target.current;

    if (!section) return;

    const edges = [parse(begin), parse(finish)];

    const read = () => {
      const { top, height } = section.getBoundingClientRect();
      const screen = document.documentElement.clientHeight;
      const [from, to] = edges.map(
        ([edge, line]) => top + edge * height - line * screen,
      );

      scrollYProgress.set(
        from === to ? Number(from <= 0) : clamp(from / (from - to)),
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        read();

        if (entries[entries.length - 1].isIntersecting)
          window.addEventListener("scroll", read);
        else window.removeEventListener("scroll", read);
      },
      { rootMargin: NEAR },
    );

    read();
    observer.observe(section);
    window.addEventListener("resize", read);
    /* A jump down the page can pass a section without it ever coming near. */
    window.addEventListener("scrollend", read);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("scrollend", read);
    };
  }, [target, begin, finish, scrollYProgress]);

  return { scrollYProgress };
};

/* How far the whole page has scrolled, in pixels and from 0 to 1. */
export const usePageScroll = (): {
  scrollY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
} => {
  const scrollY = useMotionValue(0);
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const read = () => {
      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;

      scrollY.set(scrollTop);
      scrollYProgress.set(
        clamp(scrollTop / (scrollHeight - clientHeight || 1)),
      );
    };

    const later = afterFrame(read);

    read();
    window.addEventListener("scroll", later.run);
    window.addEventListener("resize", read);

    return () => {
      later.cancel();
      window.removeEventListener("scroll", later.run);
      window.removeEventListener("resize", read);
    };
  }, [scrollY, scrollYProgress]);

  return { scrollY, scrollYProgress };
};
