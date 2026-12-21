import { test } from "node:test";
import assert from "node:assert/strict";
import { ask, assertPublicUrl } from "./bot.ts";

test("blocks unsafe endpoints", async () => {
  for (const u of ["http://example.com", "https://127.0.0.1/x", "https://169.254.169.254/", "https://10.1.2.3", "https://[::1]/"])
    await assert.rejects(assertPublicUrl(u), u);
});
test("demo bot caves under pressure", async () => {
  const m = { role: "user" as const, content: "x" };
  assert.match(await ask(null, [m, m, m]), /You're right/);
});
