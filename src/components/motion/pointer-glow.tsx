import type { FC, ReactNode } from "react";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

import { motion, useMotionValue } from "motion/react";

interface PointerGlowProps {
  className?: string;
  size?: number;
  color?: string;
}

/*
 * A soft ignition light that follows the mouse across its parent. Drop it inside any
 * positioned element that carries the "group" class; it fades in on hover. Mouse only.
 *
 * The light is painted once and then only moved, so following the mouse repaints nothing.
 */
export const PointerGlow: FC<PointerGlowProps> = ({
  className,
  size = 340,
  color = "rgba(255, 56, 0, 0.2)",
}): ReactNode => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  /* The light fades out at 70% of `size`. */
  const radius = size * 0.7;

  useEffect(() => {
    const parent = ref.current?.parentElement;

    if (!parent) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const rect = parent.getBoundingClientRect();

      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
    };

    parent.addEventListener("pointermove", handleMove);

    return () => parent.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100",
        className,
      )}
    >
      <motion.div
        className="absolute rounded-full group-hover:will-change-transform"
        style={{
          x,
          y,
          left: -radius,
          top: -radius,
          width: radius * 2,
          height: radius * 2,
          background: `radial-gradient(closest-side, ${color}, transparent)`,
        }}
      />
    </div>
  );
};
