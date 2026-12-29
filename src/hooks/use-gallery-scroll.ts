import type { FocusEvent, MouseEvent, RefObject } from "react";
import type { MotionValue } from "motion/react";

import { useEffect, useRef } from "react";
import { scrollToTop } from "@/lib/scroll";
import { afterFrame } from "@/lib/after-frame";
import { useMotionValue } from "motion/react";

/* The same line as Tailwind's lg: the gallery pins from here up and is a swiped carousel below it. */
const PINNED = "(min-width: 64rem)";

/* How long the scroll has to rest before the cards answer the mouse again. */
const REST_MS = 120;

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/* One keyframe animation of the gallery and the stretch of the scroll it plays over. */
type Layer = {
  animation: Animation;
  from: number;
  to: number;
  duration: number;
};

interface GalleryScroll {
  wrapRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  /* Lies over the cards while they move. */
  shieldRef: RefObject<HTMLDivElement | null>;
  /* The project in focus. A motion value, so a change renders only the parts that show it. */
  current: MotionValue<number>;
  swipeProgress: MotionValue<number>;
  goTo: (index: number) => void;
  handleFocus: (event: FocusEvent<HTMLElement>) => void;
  handleWheel: () => void;
  handleShieldClick: (event: MouseEvent<HTMLElement>) => void;
}

/*
 * Everything the home gallery needs from the scroll. The browser moves the track and the cards itself
 * (`gallery-layer` in globals.css); this measures where each card reaches the middle, keeps track of the
 * project in focus and jumps to a project.
 */
export const useGalleryScroll = (): GalleryScroll => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shieldRef = useRef<HTMLDivElement>(null);
  const pinned = useRef(false);
  const points = useRef<number[]>([]);
  const layers = useRef<Layer[]>([]);
  const jump = useRef<number | null>(null);
  const rest = useRef(0);
  const current = useMotionValue(0);
  const swipeProgress = useMotionValue(0);

  /* The card nearest the middle is in focus. A jump names its project at once and skips the ones it passes. */
  const follow = (value: number) => {
    const distances = points.current.map((point) => Math.abs(point - value));
    const nearest = distances.indexOf(Math.min(...distances));

    layers.current.forEach(({ animation, from, to, duration }) => {
      const time = clamp((value - from) / (to - from)) * duration;

      if (animation.currentTime !== time) animation.currentTime = time;
    });

    if (nearest < 0) return;
    if (jump.current !== null && jump.current !== nearest) return;

    jump.current = null;
    current.set(nearest);
  };

  const position = (): number => {
    const wrap = wrapRef.current;
    const track = trackRef.current;

    if (!wrap || !track) return 0;

    if (!pinned.current)
      return clamp(track.scrollLeft / (track.scrollWidth - track.clientWidth));

    const { top, height } = wrap.getBoundingClientRect();

    return clamp(-top / (height - window.innerHeight));
  };

  /*
   * Cards sliding under a resting mouse would each start and stop their hover effects, which costs more
   * than the scroll itself. A clear sheet covers them until the scroll rests.
   */
  const holdHover = () => {
    const shield = shieldRef.current;

    if (!shield) return;

    shield.style.display = "block";
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => {
      shield.style.display = "";
      jump.current = null;
      follow(position());
    }, REST_MS);
  };

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;

    if (!wrap || !track) return;

    const media = window.matchMedia(PINNED);
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-gallery-card]"),
    );

    /* Below lg the card in the middle wears its hover look, since a touch screen has no hover. */
    const middle = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          target.setAttribute("data-view", isIntersecting ? "on" : "off"),
        ),
      { rootMargin: "0px -15%", threshold: 0.6 },
    );

    /*
     * A card waiting off to the side counts as hidden, so the browser would fetch its pictures only as
     * it slides in. Ask for all of them while the gallery is still two screens away.
     */
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        track.querySelectorAll("img").forEach((image) => {
          image.loading = "eager";
        });
        near.disconnect();
      },
      { rootMargin: "200% 0px" },
    );

    const measure = () => {
      pinned.current = media.matches;
      middle.disconnect();

      const view = pinned.current ? window.innerWidth : track.clientWidth;
      const span =
        (pinned.current ? track.offsetWidth : track.scrollWidth) - view;
      const inset = pinned.current
        ? view / 2 - cards[0].offsetWidth / 2
        : Number.parseFloat(getComputedStyle(track).paddingLeft);

      if (!pinned.current) cards.forEach((card) => middle.observe(card));
      if (span <= 0) return;

      points.current = cards.map((card) =>
        clamp((card.offsetLeft - inset) / span),
      );

      const step = points.current[1] - points.current[0];

      points.current.forEach((point, index) =>
        wrap.style.setProperty(`--at-${index}`, `${point * 100}%`),
      );
      wrap.style.setProperty("--gallery-step", `${step * 100}%`);

      /* Browsers that cannot tie an animation to the scroll: collect the paused ones and move them in follow(). */
      if (!CSS.supports("animation-timeline", "view()"))
        layers.current = wrap
          .getAnimations({ subtree: true })
          .filter((animation) =>
            (animation as CSSAnimation).animationName?.startsWith("gallery-"),
          )
          .map((animation) => {
            const target = (animation.effect as KeyframeEffect).target!;
            const card = cards.findIndex((item) => item.contains(target));
            const at = card < 0 ? 0.5 : points.current[card];
            const reach =
              card < 0
                ? 0.5
                : step *
                  Number(getComputedStyle(target).getPropertyValue("--reach"));

            return {
              animation,
              from: at - reach,
              to: at + reach,
              duration: Number(animation.effect?.getComputedTiming().duration),
            };
          });

      follow(position());
    };

    const handleSwipe = () => {
      if (pinned.current) return;

      const value = position();

      swipeProgress.set(value);
      follow(value);
    };

    /*
     * Only while the pinned section is on screen. Browsers that need the script to move the layers get it
     * inside the frame; the others only need the project in focus, which can wait until the frame is drawn.
     */
    const label = afterFrame(() => follow(position()));
    const handleScroll = () => {
      if (!pinned.current) return;

      holdHover();
      if (layers.current.length) follow(position());
      else label.run();
    };
    const onScreen = new IntersectionObserver(
      (entries) => {
        follow(position());

        if (entries[entries.length - 1].isIntersecting)
          window.addEventListener("scroll", handleScroll);
        else window.removeEventListener("scroll", handleScroll);
      },
      { rootMargin: "200px 0px" },
    );

    /* A finger or mouse on the track takes over from a jump. */
    const handleGrab = () => {
      jump.current = null;
    };

    measure();
    near.observe(wrap);
    onScreen.observe(wrap);
    track.addEventListener("pointerdown", handleGrab);
    track.addEventListener("scroll", handleSwipe);
    window.addEventListener("resize", measure);

    return () => {
      near.disconnect();
      middle.disconnect();
      onScreen.disconnect();
      label.cancel();
      window.removeEventListener("scroll", handleScroll);
      track.removeEventListener("pointerdown", handleGrab);
      track.removeEventListener("scroll", handleSwipe);
      window.removeEventListener("resize", measure);
      window.clearTimeout(rest.current);
    };
  }, []);

  /* Glides to the scroll position where a project sits in focus, or to the end of the track for anything after the last one. */
  const goTo = (index: number) => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const point = points.current[index] ?? 1;

    if (!wrap || !track || !points.current.length) return;

    jump.current = Math.min(index, points.current.length - 1);
    current.set(jump.current);

    if (!pinned.current) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      track.scrollTo({
        left: point * (track.scrollWidth - track.clientWidth),
        behavior: reduce ? "auto" : "smooth",
      });
      return;
    }

    const top = wrap.getBoundingClientRect().top + window.scrollY;

    scrollToTop(top + point * (wrap.offsetHeight - window.innerHeight));
  };

  return {
    wrapRef,
    trackRef,
    shieldRef,
    current,
    swipeProgress,
    goTo,
    /* Keyboard focus on a card that is off screen brings that card to the middle. */
    handleFocus: (event) => {
      if (!pinned.current || !event.target.matches(":focus-visible")) return;

      const cards = Array.from(event.currentTarget.children);
      const index = cards.findIndex((card) => card.contains(event.target));

      if (index >= 0) goTo(index);
    },
    /* A visitor who scrolls during a jump takes over from it. */
    handleWheel: () => {
      jump.current = null;
    },
    /* A click in the moment before the sheet lifts still opens the card under it. */
    handleShieldClick: (event) => {
      event.currentTarget.style.display = "";
      document
        .elementFromPoint(event.clientX, event.clientY)
        ?.dispatchEvent(new window.MouseEvent("click", event.nativeEvent));
    },
  };
};
