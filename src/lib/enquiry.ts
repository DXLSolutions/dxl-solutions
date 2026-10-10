/** Options shared by the enquiry form (client) and /api/enquiry (server). */

export const SERVICE_OPTIONS = [
  { value: "web", label: "Websites and web apps" },
  { value: "apps", label: "Mobile apps" },
  { value: "marketing", label: "Marketing and social" },
  { value: "brand", label: "Branding and design" },
] as const;

// Client budget ranges, shown in USD and PKR. These describe the client's
// budget, never our prices. Keep "to" instead of dashes in labels.
export const BUDGET_OPTIONS = [
  { value: "under-5k", label: "Under USD 5,000 (under PKR 1.4M)" },
  { value: "5k-15k", label: "USD 5,000 to 15,000 (PKR 1.4M to 4.2M)" },
  { value: "15k-40k", label: "USD 15,000 to 40,000 (PKR 4.2M to 11M)" },
  { value: "40k-plus", label: "Above USD 40,000 (above PKR 11M)" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const TIMELINE_OPTIONS = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-month", label: "Within a month" },
  { value: "1-3-months", label: "In one to three months" },
  { value: "3-plus-months", label: "Three months or more" },
  { value: "exploring", label: "Just exploring" },
] as const;

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]["value"];
export type BudgetValue = (typeof BUDGET_OPTIONS)[number]["value"];
export type TimelineValue = (typeof TIMELINE_OPTIONS)[number]["value"];

export const LIMITS = { name: 120, company: 160, email: 254, phone: 40, message: 3000, messageMin: 10 } as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_PATTERN = /^[+\d][\d\s()-]{6,}$/;

export function labelFor<T extends { value: string; label: string }>(options: readonly T[], value: string) {
  return options.find((o) => o.value === value)?.label ?? value;
}
