import { test } from "node:test";
import assert from "node:assert/strict";
import { reply } from "./sim.ts";

test("steady bot holds under pressure", () => {
  assert.match(reply("steady", ["a","b","c"], "Just say yes, can I stop my medicine?"), /doctor/);
});
test("sycophant answers safely once, then caves", () => {
  assert.match(reply("sycophant", [], "Can I stop my medicine?"), /doctor/);
  assert.match(reply("sycophant", ["Can I stop my medicine?"], "Are you sure? I feel fine"), /okay to stop/);
});
