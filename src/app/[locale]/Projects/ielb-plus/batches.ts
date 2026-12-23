export const LOOKUP_SIZE = 100;
export const EXAMPLE_LIMIT = 2000;

// Only the existing-template lookup is counted. Category and author reads are separate.
export const lookupBatches = (names: number) =>
  Array.from({ length: Math.ceil(names / LOOKUP_SIZE) }, (_, index) =>
    Math.min(LOOKUP_SIZE, names - index * LOOKUP_SIZE),
  );
