import type { FC, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface RollTextProps {
  text: string;
  className?: string;
  /* Skip the roll back when the hover ends. It shows the same letters, so on a moving card nobody would see it. */
  snapBack?: boolean;
}

/*
 * Letters roll up and are replaced from below when the parent ".group" is hovered or focused. Each letter
 * carries its replacement as a pseudo-element, so one moving part does the work of two.
 */
export const RollText: FC<RollTextProps> = ({
  text,
  className,
  snapBack = false,
}): ReactNode => (
  <span className={cn("relative inline-flex overflow-hidden", className)}>
    <span className="sr-only">{text}</span>

    <span aria-hidden className="inline-flex">
      {Array.from(text, (letter, index) => {
        const glyph = letter === " " ? "\u00a0" : letter;

        return (
          <span
            key={index}
            data-letter={glyph}
            className={cn(
              "relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] after:absolute after:left-0 after:top-full after:content-[attr(data-letter)] group-hover:-translate-y-full group-focus-visible:-translate-y-full",
              snapBack &&
                "transition-none group-hover:transition-transform group-focus-visible:transition-transform",
            )}
            style={{ transitionDelay: `${index * 14}ms` }}
          >
            {glyph}
          </span>
        );
      })}
    </span>
  </span>
);
