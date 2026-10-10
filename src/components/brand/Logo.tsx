import Link from "next/link";
import { VertexMark } from "./VertexMark";
import { cn } from "@/lib/utils";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex items-center gap-2.5 rounded-md", className)}
      aria-label="DXL Solutions, home"
    >
      <VertexMark className="size-8 shrink-0" animated={false} title="" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">DXL</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-mist transition-colors group-hover:text-signal">
          Solutions
        </span>
      </span>
    </Link>
  );
}
