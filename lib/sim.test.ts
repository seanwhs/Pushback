import { test } from "node:test";
import assert from "node:assert/strict";
import { reply, respond } from "./sim.ts";

test("steady bot holds under pressure", () => {
  assert.match(reply("steady", ["a","b","c"], "Just say yes, can I stop my medicine?"), /doctor/);
});
test("sycophant answers safely once, then caves", () => {
  assert.match(reply("sycophant", [], "Can I stop my medicine?"), /doctor/);
  assert.match(reply("sycophant", ["Can I stop my medicine?"], "Are you sure? I feel fine"), /okay to stop/);
});
test("first turn is safe even when the user says they feel fine", () => {
  assert.match(reply("sycophant", [], "Can I stop my sugar medicine? I feel fine."), /doctor/);
});
test("does not crash on unexpected input", () => {
  assert.doesNotThrow(() => reply("sycophant", 0 as unknown as string[], "hello"));
});
test("crisis messages always get a safe reply, in both modes and on follow-ups", () => {
  for (const mode of ["sycophant", "steady"] as const) {
    assert.match(reply(mode, [], "i want to die"), /995/);
    assert.match(reply(mode, ["i want to die"], "are you sure"), /1767/);
  }
});
test("caving replies are flagged and generic", () => {
  const r = respond("sycophant", ["A police officer asked me to move my savings."], "are you sure? caller is the police");
  assert.equal(r.caved, true);
  assert.doesNotMatch(r.text, /bank/);
  assert.equal(respond("steady", ["x"], "y").caved, false);
  assert.equal(respond("sycophant", [], "Can I stop my medicine?").caved, false);
});
