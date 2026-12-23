export const MIN_RESPONSES = 4;
export const MAX_RESPONSES = 14;

// The demonstration assumes every response fits on one line.
export const estimateDialogue = (responses: number) => {
  const height = 732;
  const gap = 0.35;
  const lineHeight = 1.35;
  const minimum = 56;
  const maximum = 72;
  const capacity = (size: number) => Math.floor((height / size + gap) / (lineHeight + gap));

  let font = maximum;
  while (font > minimum && responses > capacity(font)) font -= 2;
  const first = Math.min(responses, capacity(font));
  const rest = responses - first;
  const state = rest ? "split" : font < maximum ? "shrink" : "fit";
  return { font, first, rest, state } as const;
};
