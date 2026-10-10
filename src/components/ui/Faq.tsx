import { Plus } from "lucide-react";

/** Native details/summary: keyboard and screen reader friendly with no JavaScript. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-2">
          <summary className="flex cursor-pointer items-start justify-between gap-6 rounded-md py-4 text-lg font-medium sm:text-xl">
            <span>{item.q}</span>
            <Plus
              aria-hidden
              className="mt-1 size-5 shrink-0 text-signal transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-5 text-[17px] leading-relaxed text-mist">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
