import assert from "node:assert/strict";
import { test } from "node:test";
import { cheapestFeasible, retainLabels } from "./paths";

test("the cheaper path wins only when its travel time fits the limit", () => {
  const fast = { cost: 13, minutes: 10 };
  const cheap = { cost: 6, minutes: 12 };
  const routes = [fast, cheap];
  assert.equal(cheapestFeasible(routes, 10), fast);
  assert.equal(cheapestFeasible(routes, 12), cheap);
});

test("the label cap applies after dominance and can eliminate a faster nondominated path", () => {
  const cheap = { cost: 3, minutes: 15 };
  const dominated = { cost: 3, minutes: 16 };
  const balanced = { cost: 6, minutes: 11 };
  const fast = { cost: 7, minutes: 10 };
  const labels = [fast, dominated, balanced, cheap];
  assert.deepEqual(retainLabels(labels), [fast, balanced, cheap]);
  assert.deepEqual(retainLabels(labels, 2), [cheap, balanced]);
});
