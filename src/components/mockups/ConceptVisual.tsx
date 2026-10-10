import type { ReactNode } from "react";
import type { Concept } from "@/lib/work";
import { cn } from "@/lib/utils";

/**
 * Code drawn mockups for the concept projects. No photos, no external
 * images. Every size uses container query units (cqw) so the compositions
 * scale cleanly from a 340px phone card to a full width case study.
 */
export function ConceptVisual({ slug, className }: { slug: Concept["slug"]; className?: string }) {
  return (
    <div className={cn("@container relative aspect-[4/3] w-full overflow-hidden", className)} aria-hidden>
      {slug === "saraya" && <Saraya />}
      {slug === "ledgerly" && <Ledgerly />}
      {slug === "dhuaan" && <Dhuaan />}
      {slug === "mehr" && <Mehr />}
    </div>
  );
}

/* Gulf real estate launch site */
function Saraya() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_10%_0%,#2b6b6b_0%,#123a3c_45%,#0a1f21_100%)]">
      <div className="absolute top-[12%] left-[9%] h-full w-[95%] overflow-hidden rounded-tl-[2.2cqw] bg-[#f4ede2] shadow-[0_4cqw_8cqw_rgba(0,0,0,0.45)] transition-transform duration-700 group-hover:-translate-y-[1.5cqw]">
        <div className="flex h-[6cqw] items-center gap-[1cqw] border-b border-black/10 px-[2.2cqw]">
          <span className="size-[1.2cqw] rounded-full bg-[#e0a28a]" />
          <span className="size-[1.2cqw] rounded-full bg-[#e6c98f]" />
          <span className="size-[1.2cqw] rounded-full bg-[#9cc0a6]" />
          <span className="ml-[3cqw] rounded-full bg-black/5 px-[2cqw] py-[0.4cqw] text-[1.5cqw] text-[#4b5b5a]">
            sarayaresidences.example
          </span>
        </div>
        <div className="flex items-center justify-between px-[3.5cqw] py-[2cqw] text-[1.6cqw] text-[#123a3c]">
          <span className="font-semibold tracking-[0.3em]">SARAYA</span>
          <span className="flex gap-[2.5cqw] opacity-70">
            <span>Residences</span>
            <span>Floor plans</span>
            <span>Location</span>
            <span dir="rtl">عربي</span>
          </span>
        </div>
        <div className="relative mx-[3.5cqw] h-[46%] overflow-hidden rounded-[1.6cqw] bg-[linear-gradient(180deg,#f2c79a_0%,#e9a77f_45%,#2b6b6b_46%,#173f42_100%)]">
          <svg viewBox="0 0 400 160" className="absolute inset-x-0 top-0 h-[46.5%] w-full" preserveAspectRatio="xMidYMax slice">
            <circle cx="300" cy="60" r="26" fill="#fbe3c4" opacity="0.9" />
            <g fill="#173f42" opacity="0.85">
              <rect x="40" y="70" width="22" height="90" />
              <rect x="66" y="40" width="18" height="120" />
              <rect x="150" y="10" width="30" height="150" rx="2" />
              <path d="M180 160 V20 L196 4 L212 20 V160 Z" />
              <rect x="230" y="60" width="20" height="100" />
              <rect x="340" y="80" width="26" height="80" />
            </g>
          </svg>
          <div className="absolute bottom-[8%] left-[3cqw] text-[#f4ede2]">
            <p className="font-display text-[4.2cqw] leading-none font-semibold tracking-[-0.03em]">Live above the water.</p>
            <span className="mt-[1.4cqw] inline-block rounded-full bg-[#f2c79a] px-[2cqw] py-[0.7cqw] text-[1.5cqw] font-semibold text-[#123a3c]">
              Book a viewing
            </span>
          </div>
        </div>
        <div className="mx-[3.5cqw] mt-[2.5cqw] grid grid-cols-3 gap-[2cqw]">
          {["One bedroom", "Two bedroom", "Penthouse"].map((label, i) => (
            <div key={label} className="rounded-[1.2cqw] border border-[#123a3c]/15 bg-white p-[1.6cqw]">
              <svg viewBox="0 0 60 40" className="h-[7cqw] w-full">
                <g fill="none" stroke="#2b6b6b" strokeWidth="1.2">
                  <rect x="2" y="2" width="56" height="36" />
                  <line x1={20 + i * 6} y1="2" x2={20 + i * 6} y2="38" />
                  <line x1="2" y1="22" x2={20 + i * 6} y2="22" />
                  <line x1={38 + i * 3} y1="2" x2={38 + i * 3} y2="24" />
                </g>
              </svg>
              <p className="mt-[1cqw] text-[1.5cqw] font-semibold text-[#123a3c]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* UK fintech app */
function Ledgerly() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_80%_10%,#1f5a45_0%,#0d2b22_55%,#081a15_100%)]">
      <div className="absolute top-[-8%] right-[-10%] size-[55cqw] rounded-full border-[0.4cqw] border-[#c8f169]/20" />
      <div className="absolute top-[4%] right-[2%] size-[40cqw] rounded-full border-[0.4cqw] border-[#c8f169]/10" />

      <Phone className="left-[12%] top-[12%] -rotate-[7deg] transition-transform duration-700 group-hover:-rotate-[4deg]">
        <div className="flex items-center justify-between text-[1.6cqw] text-[#cfe3d8]">
          <span>Good morning, Sam</span>
          <span className="size-[3.2cqw] rounded-full bg-[#c8f169]" />
        </div>
        <div className="mt-[2.5cqw] rounded-[2cqw] bg-[#c8f169] p-[2.2cqw] text-[#0d2b22]">
          <p className="text-[1.5cqw] font-medium">Payment received</p>
          <p className="mt-[0.5cqw] font-display text-[4.4cqw] leading-none font-semibold tracking-[-0.03em]">£1,250.00</p>
          <p className="mt-[0.8cqw] text-[1.4cqw] opacity-75">Sorted into your pots</p>
        </div>
        <div className="mt-[2.4cqw] space-y-[1.6cqw]">
          {[
            { label: "Tax", w: "62%", c: "bg-[#c8f169]" },
            { label: "Savings", w: "38%", c: "bg-[#7fd1b0]" },
            { label: "Spending", w: "84%", c: "bg-[#f4f1e8]" },
          ].map((p) => (
            <div key={p.label}>
              <div className="flex justify-between text-[1.4cqw] text-[#cfe3d8]">
                <span>{p.label}</span>
                <span className="opacity-60">Pot</span>
              </div>
              <div className="mt-[0.6cqw] h-[1.2cqw] rounded-full bg-white/10">
                <div className={cn("h-full rounded-full", p.c)} style={{ width: p.w }} />
              </div>
            </div>
          ))}
        </div>
      </Phone>

      <Phone className="left-[50%] top-[20%] rotate-[6deg] transition-transform duration-700 group-hover:rotate-[3deg]">
        <p className="text-[1.6cqw] text-[#cfe3d8]">Tax pot</p>
        <div className="relative mx-auto mt-[2cqw] size-[20cqw]">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="#c8f169" strokeWidth="10" strokeDasharray="264" strokeDashoffset="80" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-[3.4cqw] font-semibold text-[#f4f1e8]">On track</span>
        </div>
        <div className="mt-[2.4cqw] rounded-[1.6cqw] bg-white/5 p-[1.8cqw] text-[1.4cqw] text-[#cfe3d8]">
          <p className="font-semibold text-[#f4f1e8]">Self assessment</p>
          <p className="mt-[0.4cqw] opacity-70">Due 31 January</p>
        </div>
        <div className="mt-[1.6cqw] rounded-full bg-[#f4f1e8] py-[1.2cqw] text-center text-[1.5cqw] font-semibold text-[#0d2b22]">
          Move money
        </div>
      </Phone>
    </div>
  );
}

function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "absolute w-[34%] rounded-[5cqw] border-[0.8cqw] border-[#1b1f1d] bg-[#0b221b] p-[2.4cqw] pt-[5cqw] shadow-[0_5cqw_10cqw_rgba(0,0,0,0.5)]",
        className
      )}
      style={{ aspectRatio: "9 / 19" }}
    >
      <span className="absolute top-[1.6cqw] left-1/2 h-[1.6cqw] w-[10cqw] -translate-x-1/2 rounded-full bg-[#1b1f1d]" />
      {children}
    </div>
  );
}

/* Karachi restaurant brand */
function Dhuaan() {
  return (
    <div className="absolute inset-0 bg-[#16110f]">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_30%_40%,rgba(242,177,52,0.18),transparent_70%)]" />
      <div className="absolute top-[14%] left-[7%] w-[50%]">
        <svg viewBox="0 0 120 70" className="w-[44%] transition-transform duration-700 group-hover:-translate-y-[1cqw]">
          <path
            d="M20 66 C 8 50, 34 44, 24 30 C 16 18, 36 10, 44 4 M50 66 C 40 52, 64 46, 56 32 C 50 22, 68 14, 76 8 M80 66 C 72 54, 94 50, 88 38"
            fill="none"
            stroke="#f2b134"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <p className="mt-[1cqw] font-display text-[11cqw] leading-[0.85] font-semibold tracking-[-0.05em] text-[#f3e6cf]">dhuaan</p>
        <p className="mt-[2cqw] text-[1.8cqw] uppercase tracking-[0.35em] text-[#f2b134]">Barbecue since dusk</p>
        <div className="mt-[4cqw] flex gap-[1.4cqw]">
          {["#16110f", "#3a2c25", "#f2b134", "#c4471f", "#f3e6cf"].map((c) => (
            <span key={c} className="size-[5.5cqw] rounded-full border border-white/15" style={{ background: c }} />
          ))}
        </div>
      </div>

      <div className="absolute top-[9%] right-[7%] w-[33%] rotate-[4deg] rounded-[1.4cqw] bg-[#f3e6cf] p-[3cqw] text-[#16110f] shadow-[0_4cqw_8cqw_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:rotate-[2deg]">
        <p className="text-[1.5cqw] uppercase tracking-[0.3em] text-[#c4471f]">Menu</p>
        <p className="mt-[0.6cqw] font-display text-[3.6cqw] leading-none font-semibold tracking-[-0.03em]">From the coals</p>
        <ul className="mt-[2.4cqw] space-y-[1.4cqw] text-[1.7cqw]">
          {["Seekh kabab", "Malai boti", "Bun kabab", "Tikka paratha roll", "Doodh patti"].map((item) => (
            <li key={item} className="flex items-end gap-[0.8cqw]">
              <span>{item}</span>
              <span className="mb-[0.5cqw] flex-1 border-b border-dotted border-[#16110f]/40" />
              <span className="size-[1.2cqw] rounded-full bg-[#f2b134]" />
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute right-[30%] bottom-[8%] grid size-[17cqw] place-items-center rounded-full bg-[#c4471f] text-center text-[1.5cqw] leading-tight font-semibold uppercase tracking-[0.15em] text-[#f3e6cf] transition-transform duration-700 group-hover:rotate-12">
        Burns Road
        <br />
        Karachi
      </div>
      <div className="absolute right-[6%] bottom-[10%] grid w-[18%] grid-cols-2 gap-[1cqw]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("aspect-square rounded-[0.8cqw]", i % 3 === 0 ? "bg-[#f2b134]" : i === 1 ? "bg-[#3a2c25]" : "bg-[#f3e6cf]")}
          />
        ))}
      </div>
    </div>
  );
}

/* D2C skincare launch */
function Mehr() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(160deg,#f6e2d8_0%,#eec4b2_60%,#e3a98f_100%)]">
      <div className="absolute bottom-0 inset-x-0 h-[22%] bg-[#d9967a]/40" />
      <div className="absolute bottom-[14%] left-[8%] flex items-end gap-[3cqw] transition-transform duration-700 group-hover:-translate-y-[1cqw]">
        {/* dropper serum */}
        <div className="flex flex-col items-center">
          <span className="h-[6cqw] w-[3.4cqw] rounded-t-full bg-[#3a1f2b]" />
          <span className="h-[2cqw] w-[6cqw] rounded-[0.6cqw] bg-[#3a1f2b]" />
          <div className="flex h-[24cqw] w-[13cqw] flex-col items-center justify-end rounded-[2cqw] bg-[#b8573a] pb-[3cqw] shadow-[inset_-1.5cqw_0_0_rgba(0,0,0,0.12)]">
            <span className="font-display text-[3cqw] font-semibold tracking-[-0.03em] text-[#f6e2d8]">mehr</span>
            <span className="mt-[0.5cqw] text-[1.2cqw] uppercase tracking-[0.2em] text-[#f6e2d8]/80">Serum</span>
          </div>
        </div>
        {/* tube */}
        <div className="flex flex-col items-center">
          <div className="flex h-[30cqw] w-[11cqw] flex-col items-center justify-start rounded-t-[1cqw] rounded-b-[3cqw] bg-[#f9efe9] pt-[4cqw] shadow-[inset_-1.5cqw_0_0_rgba(0,0,0,0.06)] [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)]">
            <span className="font-display text-[2.8cqw] font-semibold tracking-[-0.03em] text-[#3a1f2b]">mehr</span>
            <span className="mt-[0.5cqw] text-[1.1cqw] uppercase tracking-[0.2em] text-[#b8573a]">SPF 50</span>
          </div>
          <span className="h-[4cqw] w-[7cqw] rounded-b-[1cqw] bg-[#3a1f2b]" />
        </div>
        {/* jar */}
        <div className="flex flex-col items-center">
          <span className="h-[4cqw] w-[17cqw] rounded-t-[1.4cqw] bg-[#3a1f2b]" />
          <div className="flex h-[11cqw] w-[16cqw] flex-col items-center justify-center rounded-b-[2cqw] bg-[#e7b8a3] shadow-[inset_-1.5cqw_0_0_rgba(0,0,0,0.08)]">
            <span className="font-display text-[2.6cqw] font-semibold tracking-[-0.03em] text-[#3a1f2b]">mehr</span>
            <span className="text-[1.1cqw] uppercase tracking-[0.2em] text-[#3a1f2b]/70">Barrier cream</span>
          </div>
        </div>
      </div>

      <div className="absolute top-[10%] right-[6%] w-[34%] rounded-[2cqw] bg-white/85 p-[2.4cqw] text-[#3a1f2b] shadow-[0_3cqw_6cqw_rgba(58,31,43,0.18)] backdrop-blur transition-transform duration-700 group-hover:-translate-y-[1cqw]">
        <div className="aspect-[4/3] overflow-hidden rounded-[1.4cqw] bg-[radial-gradient(circle_at_40%_40%,#f6e2d8,#e3a98f)]">
          <div className="mx-auto h-full w-[30%] translate-y-[18%] rounded-t-[1.2cqw] bg-[#b8573a]" />
        </div>
        <p className="mt-[1.8cqw] font-display text-[2.6cqw] leading-tight font-semibold tracking-[-0.02em]">Daily Glow Serum</p>
        <p className="mt-[0.4cqw] text-[1.4cqw] opacity-70">Niacinamide and tamarind</p>
        <div className="mt-[1.8cqw] rounded-full bg-[#3a1f2b] py-[1.1cqw] text-center text-[1.5cqw] font-semibold text-[#f6e2d8]">Add to bag</div>
      </div>
      <div className="absolute right-[10%] bottom-[10%] rounded-full bg-[#3a1f2b] px-[2.2cqw] py-[1cqw] text-[1.5cqw] font-medium text-[#f6e2d8]">
        Made for warm climates
      </div>
    </div>
  );
}
