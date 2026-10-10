import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, index }: { children: ReactNode; className?: string; index?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-mist", className)}>
      {index && <span className="font-display text-signal">{index}</span>}
      <span className="h-px w-8 bg-line-strong" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
