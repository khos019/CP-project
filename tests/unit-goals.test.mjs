// app/ui/unit-goals.ts is generated from roadmap-content.ts so the roadmap
// cards do not pull every lesson into the first bundle. They must agree:
// rerun `node tools/unit-goals/build.mjs` when this fails.
import { test } from "node:test";
import assert from "node:assert/strict";
import { unitContent } from "../app/ui/roadmap-content.ts";
import { unitGoals } from "../app/ui/unit-goals.ts";

test("unit goals match roadmap-content", () => {
  const expected = Object.fromEntries(Object.entries(unitContent).map(([id, u]) => [id, [u.goalUz, u.goalEn]]));
  assert.deepEqual(unitGoals, expected);
});
