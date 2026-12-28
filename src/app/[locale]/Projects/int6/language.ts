export const scenarios = ["start", "concurrent", "legacy"] as const;
export type Scenario = typeof scenarios[number];
export const languages = ["pt-BR", "en", "es"] as const;
export type Language = typeof languages[number];

// These sample API messages keep the flow's language in both portfolio locales.
export const messages = {
  "pt-BR": { running: "Fluxo em andamento", finished: "Fluxo finalizado" },
  en: { running: "Flow in progress", finished: "Flow finished" },
  es: { running: "Flujo en curso", finished: "Flujo finalizado" },
};

const installations = [
  { id: "A", initial: "pt", saved: "pt-BR", legacy: "pt-BR", later: "es" },
  { id: "B", initial: "es-MX", saved: "es", legacy: null, later: "pt" },
] as const;

export function getTranslations(scenario: Scenario, requested: Language) {
  return installations.map(({ id, initial, saved, legacy, later }) => {
    const stored = scenario === "legacy" ? legacy : saved;
    const language = stored ?? "en";
    const request = { start: initial, concurrent: requested, legacy: later }[scenario];
    const message = scenario === "start" ? messages[language].running : messages[language].finished;
    return { id, request, stored, language, message };
  });
}

// B starts first. A sets its language during B's wait and finishes before B.
export function getExecution(isolated: boolean) {
  const [a, b] = installations;
  return [b, a].map(({ id, saved }) => ({
    id,
    initial: saved,
    response: isolated ? saved : a.saved,
  }));
}

export function getExecutionSteps(isolated: boolean) {
  const [b, a] = getExecution(isolated);
  return [
    { flow: b, event: "begin", description: "beginB" },
    { flow: a, event: "begin", description: "beginA" },
    { flow: a, event: "finish", description: "finishA" },
    { flow: b, event: "finish", description: isolated ? "isolated" : "global" },
  ] as const;
}
