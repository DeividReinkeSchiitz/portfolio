import assert from "node:assert/strict";
import { test } from "node:test";
import { getReadingProgress, initiallyPublished } from "./readingPlan";

test("releasing a devotional again restores editorial order, not publication order", () => {
  const plan = getReadingProgress(["light", "path", "rest"]);
  assert.deepEqual(plan.available, initiallyPublished);
  assert.equal(plan.target, "rest");
  assert.deepEqual(plan.completed, ["path", "light"]);
  assert.equal(plan.complete, false);
});

test("removing the last opened devotional falls back to the first available even if already read", () => {
  const plan = getReadingProgress(["light", "path"]);
  assert.equal(plan.target, "path");
  assert.equal(plan.position, "fallback");
  assert.equal(plan.complete, true);
  assert.equal(getReadingProgress(["promise", "path", "light"]).complete, false);
});

test("an empty plan has no reading target and is not complete", () => {
  const plan = getReadingProgress([]);
  assert.equal(plan.target, null);
  assert.equal(plan.position, "none");
  assert.equal(plan.complete, false);
});
