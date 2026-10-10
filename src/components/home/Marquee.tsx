import { VertexMark } from "@/components/brand/VertexMark";

const ITEMS = [
  "Websites",
  "Web apps",
  "iOS apps",
  "Android apps",
  "Brand identity",
  "Design systems",
  "Social content",
  "Paid media",
  "SEO",
  "Online stores",
  "Packaging",
  "Email journeys",
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item, i) => (
        <li key={item} className="flex items-center">
          <span
            className={
              i % 2 === 0
                ? "px-6 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
                : "px-6 font-display text-3xl font-semibold tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_var(--mist)] sm:text-5xl"
            }
          >
            {item}
          </span>
          <VertexMark className="size-5 shrink-0 sm:size-7" variant="signal" animated={false} title="" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What we make" className="overflow-hidden border-y border-line py-8 sm:py-10">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
