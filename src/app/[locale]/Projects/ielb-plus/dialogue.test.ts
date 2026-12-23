import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateDialogue, MAX_RESPONSES, MIN_RESPONSES } from "./dialogue";

test("the slide demo fits, shrinks and then splits one-line dialogue at the font floor", () => {
  assert.deepEqual(estimateDialogue(6), { first: 6, rest: 0, font: 72, state: "fit" });
  assert.deepEqual(estimateDialogue(7), { first: 7, rest: 0, font: 62, state: "shrink" });
  assert.deepEqual(estimateDialogue(8), { first: 7, rest: 1, font: 56, state: "split" });
});

test("every response in the slider range fits on the two visible slides", () => {
  for (let count = MIN_RESPONSES; count <= MAX_RESPONSES; count++) {
    const { first, rest, font } = estimateDialogue(count);
    assert.equal(first + rest, count);
    assert.ok(first >= rest && rest >= 0);
    for (const lines of [first, rest]) {
      const gaps = Math.max(0, lines - 1);
      assert.ok((1.35 * lines + 0.35 * gaps) * font <= 732);
    }
  }
});
