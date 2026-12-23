import assert from "node:assert/strict";
import { test } from "node:test";
import { lookupBatches } from "./batches";

test("a lookup starts a new group only when the next name exceeds 100", () => {
  assert.deepEqual(lookupBatches(1), [1]);
  assert.deepEqual(lookupBatches(100), [100]);
  assert.deepEqual(lookupBatches(101), [100, 1]);
  assert.deepEqual(lookupBatches(245), [100, 100, 45]);
});

test("the 2,000-name example makes twenty full lookups without an extra empty group", () => {
  assert.deepEqual(lookupBatches(2000), Array(20).fill(100));
});
