import { cn } from "@/lib/utils";

/** Mandatory label on every concept project. Never remove. */
export function ConceptBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-ember/50 bg-ink/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ember backdrop-blur",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-ember" aria-hidden />
      Concept project
    </span>
  );
}
