export const scenarios = ["join", "retry", "leave", "resume", "failure"] as const;
export type Scenario = typeof scenarios[number] | "repaired";

// Each illustration isolates one reader on an otherwise empty plan.
export const participation = {
  join:     { requests: 4, active: true,  before: 0, after: 1 },
  retry:    { requests: 1, active: true,  before: 1, after: 1 },
  leave:    { requests: 2, active: false, before: 1, after: 0 },
  resume:   { requests: 1, active: true,  before: 0, after: 1 },
  failure:  { requests: 1, active: false, before: 1, after: 1 },
  repaired: { requests: 1, active: false, before: 1, after: 0 },
} as const satisfies Record<Scenario, { requests: number; active: boolean; before: number; after: number }>;

export const readingOrder = ["promise", "path", "rest", "seed", "light"] as const;
export type Reading = typeof readingOrder[number];
export const initiallyPublished: Reading[] = ["path", "rest", "light"];
const lastOpened: Reading = "rest";
const finished: Reading[] = ["path", "light"];

export const getReadingProgress = (published: Reading[]) => {
  const available = readingOrder.filter((id) => published.includes(id));
  const completed = available.filter((id) => finished.includes(id));
  const position = available.includes(lastOpened) ? "last" : available.length ? "fallback" : "none";
  return {
    available,
    completed,
    position,
    target: position === "last" ? lastOpened : available[0] ?? null,
    complete: available.length > 0 && completed.length === available.length,
  } as const;
};
