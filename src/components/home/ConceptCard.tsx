import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ConceptVisual } from "@/components/mockups/ConceptVisual";
import { ConceptBadge } from "@/components/ui/ConceptBadge";
import type { Concept } from "@/lib/work";

export function ConceptCard({ concept }: { concept: Concept }) {
  return (
    <Link href={`/work#${concept.slug}`} className="group block rounded-[1.75rem]">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-line">
        <ConceptVisual slug={concept.slug} className="transition-transform duration-700 group-hover:scale-[1.02]" />
        <ConceptBadge className="absolute top-4 left-4" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6 px-1">
        <div>
          <h3 className="text-2xl sm:text-3xl">{concept.name}</h3>
          <p className="mt-1 text-sm uppercase tracking-[0.16em] text-mist-deep">
            {concept.sector}, {concept.market}
          </p>
          <p className="mt-3 max-w-md leading-relaxed text-mist">{concept.tagline}</p>
        </div>
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
