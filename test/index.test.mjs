import assert from "node:assert/strict";
import test from "node:test";
import { generateWithMalibu, MALIBU_API_BASE, MALIBU_TEE_MODEL } from "../src/index.mjs";

test("generateWithMalibu calls Malibu chat completions", async () => {
  let seenUrl = "";
  let seenModel = "";
  const out = await generateWithMalibu("Hello", {
    apiKey: "ml_test",
    tee: true,
    fetch: async (url, init) => {
      seenUrl = String(url);
      seenModel = JSON.parse(String(init.body)).model;
      return new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), { status: 200 });
    },
  });
  assert.equal(out, "ok");
  assert.equal(seenUrl, `${MALIBU_API_BASE}/chat/completions`);
  assert.equal(seenModel, MALIBU_TEE_MODEL);
});

test("missing key references ghwindsurf", async () => {
  await assert.rejects(() => generateWithMalibu("Hi", { apiKey: "" }), /ref=ghwindsurf/);
});
