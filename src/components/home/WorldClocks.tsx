"use client";

import { useSyncExternalStore } from "react";

const ZONES = [
  { city: "Karachi", tz: "Asia/Karachi", home: true },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "London", tz: "Europe/London" },
  { city: "New York", tz: "America/New_York" },
] as const;

// Minute resolution clock as an external store: stable snapshot within a
// minute, null on the server so hydration never mismatches.
function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 15_000);
  return () => window.clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / 60_000);
const getServerSnapshot = () => null;

export function WorldClocks() {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = minute === null ? null : new Date(minute * 60_000);

  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4" aria-label="Local times where we work">
      {ZONES.map((z) => (
        <li key={z.city} className="bg-ink px-4 py-4 sm:px-5">
          <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-mist">
            {"home" in z && z.home && <span className="size-1.5 animate-pulse-dot rounded-full bg-ember" aria-hidden />}
            {z.city}
          </p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums tracking-[-0.02em]">
            {now ? (
              new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: z.tz }).format(now)
            ) : (
              <span className="opacity-0">00:00</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
