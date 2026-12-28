import type { FC, ReactNode } from "react";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";

/*
 * Touch screens have no hover. Drop this inside a positioned element that carries `group/focus`:
 * it sets `data-focus="on"` on that parent while it crosses the middle band of the screen, so
 * hover styles can be mirrored with `max-lg:group-data-[focus=on]/focus:` and desktop stays as it is.
 */
export const FocusProbe: FC = (): ReactNode => {
  const ref = useRef<HTMLSpanElement>(null);
  const focused = useInView(ref, { margin: "-42% 0px -42% 0px" });

  useEffect(() => {
    ref.current?.parentElement?.setAttribute(
      "data-focus",
      focused ? "on" : "off",
    );
  }, [focused]);

  return (
    <span
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0"
    />
  );
};
