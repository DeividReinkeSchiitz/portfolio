interface Path {
  cost: number;
  minutes: number;
}

export function cheapestFeasible<T extends Path>(routes: readonly T[], limit: number) {
  return routes.filter((route) => route.minutes <= limit).sort((a, b) => a.cost - b.cost).at(0);
}

// Only compare paths that end at the same vertex in the same partition.
export function retainLabels<T extends Path>(labels: readonly T[], cap?: number) {
  const frontier = labels.filter((candidate) => !labels.some((other) =>
    other.cost <= candidate.cost && other.minutes <= candidate.minutes &&
    (other.cost < candidate.cost || other.minutes < candidate.minutes),
  ));
  return cap === undefined ? frontier : frontier.sort((a, b) => a.cost - b.cost).slice(0, cap);
}
