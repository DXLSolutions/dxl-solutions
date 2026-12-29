import type { FC, ReactNode } from "react";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorVariant = "default" | "hover" | "label" | "hidden";

const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor]';
const TEXT_ENTRY = 'input, textarea, select, [contenteditable="true"]';

const SHAPE =
  "absolute left-0 top-0 -translate-1/2 rounded-full transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]";

export const Cursor: FC = (): ReactNode => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.45 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!fine.matches) return;

    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target : null;

      if (!element) return;

      if (element.closest(TEXT_ENTRY)) {
        setVariant("hidden");
        return;
      }

      const interactive = element.closest(INTERACTIVE);
      const text = interactive?.getAttribute("data-cursor") ?? "";

      if (text) {
        setVariant("label");
        setLabel(text);
      } else if (interactive) {
        setVariant("hover");
      } else {
        setVariant("default");
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerover", handleOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const shape = visible ? variant : "hidden";

  /*
   * A dot, a ring and a labelled disc that trade places by growing and shrinking. Each keeps its own size:
   * one shape that changes width and height would make the browser lay out the page on every frame. The
   * thin outline keeps them visible on a panel of their own colour.
   */
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-110 will-change-transform"
      style={{ x: springX, y: springY }}
    >
      <span
        className={cn(
          SHAPE,
          "size-2.5 bg-bone shadow-[0_0_0_1px_var(--color-void)]",
          shape !== "default" && "scale-0 opacity-0",
        )}
      />
      <span
        className={cn(
          SHAPE,
          "size-11.5 border border-bone/90 shadow-[0_0_0_1px_var(--color-void)]",
          shape !== "hover" && "scale-[0.22] opacity-0",
        )}
      />
      <span
        className={cn(
          SHAPE,
          "flex size-23 items-center justify-center bg-ignition px-3 text-center leading-snug font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-void",
          shape !== "label" && "scale-[0.11] opacity-0",
        )}
      >
        {label}
      </span>
    </motion.div>
  );
};
