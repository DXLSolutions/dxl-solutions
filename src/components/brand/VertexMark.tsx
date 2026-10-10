"use client";

import { m, useReducedMotion } from "framer-motion";
import { VERTEX_PATH } from "./vertex-path";

/**
 * Exact DXL "Vertex" mark-traced with potrace directly from the official
 * DXL-mark-ink-8K.png, not hand-approximated. Single compound path,
 * evenodd fill, 1024x1024 viewBox.
 *
 * Copied from dxl.academy. DXL Solutions uses the same mark as a sister
 * brand; the "signal" variant fills it with the brighter Solutions blue.
 * The mark is always a single flat fill, never a gradient.
 */

export function VertexMark({
  className,
  variant = "reverse",
  animated = true,
  title = "DXL Vertex mark",
}: {
  className?: string;
  variant?: "ink" | "reverse" | "signal";
  animated?: boolean;
  /** Pass an empty string when the mark is decorative. */
  title?: string;
}) {
  const reduce = useReducedMotion();
  const fill =
    variant === "ink" ? "var(--ink)" : variant === "signal" ? "var(--signal)" : "var(--paper)";
  const play = animated && !reduce;

  return (
    <svg
      viewBox="0 0 1024 1024"
      className={className}
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <m.path
        d={VERTEX_PATH}
        fill={fill}
        fillRule="evenodd"
        initial={play ? { opacity: 0, scale: 0.85 } : undefined}
        animate={play ? { opacity: 1, scale: 1 } : undefined}
        style={{ transformOrigin: "512px 512px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
