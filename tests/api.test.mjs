// Tests for the Node.js API: run with `npm test`.
import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../api/core.mjs";

const get = async p => (await handle(new Request("http://t/api/" + p))).json();
const post = async (p, body) => handle(new Request("http://t/api/" + p, { method: "POST", body: JSON.stringify(body) }));

test("topics list has nine layers and no quiz answers", async () => {
  const { topics, refPages } = await get("topics");
  assert.equal(topics.length, 9);
  assert.equal(refPages.length, 5);
  assert.ok(topics.every(t => !("quiz" in t) && t.questions === 5));
});

test("quiz sends questions without answers", async () => {
  const q = await get("quiz/memory");
  assert.equal(q.questions.length, 5);
  assert.ok(q.questions.every(x => !("c" in x) && !("why" in x)));
});

test("check marks an answer and explains it", async () => {
  const r = await (await post("quiz/memory/check", { index: 0, choice: 0 })).json();
  assert.equal(r.correct, true);
  assert.equal(r.answer, 0);
  assert.match(r.why, /Cowan/);
  assert.equal((await post("quiz/memory/check", { index: 9, choice: 0 })).status, 400);
});

test("score totals a whole attempt", async () => {
  const r = await (await post("quiz/biology/score", { answers: [1, 1, 1, 3, 1] })).json();
  assert.equal(r.score, 5);
  assert.equal(r.total, 5);
});

test("search finds a study and links its page", async () => {
  const { results } = await get("search?q=milgram");
  assert.ok(results.length > 0);
  assert.ok(results.some(r => r.page === "social"));
});

test("unknown paths answer 404", async () => {
  assert.equal((await handle(new Request("http://t/api/nope"))).status, 404);
  assert.equal((await handle(new Request("http://t/api/quiz/nope"))).status, 404);
});

test("library has sources, books, concepts and replications for every layer", async () => {
  const lib = await get("library");
  const { topics } = await get("topics");
  assert.ok(lib.open.length >= 5 && lib.open.every(o => o.url.startsWith("https://") && o.licence));
  for (const t of topics) {
    assert.ok(lib.readings[t.id]?.length, "readings for " + t.id);
    assert.ok(lib.books.some(b => b.topic === t.id), "books for " + t.id);
    assert.ok(lib.concepts.filter(c => c.topic === t.id).length >= 5, "concepts for " + t.id);
  }
  const ids = new Set(topics.map(t => t.id));
  assert.ok(lib.replications.every(r => ids.has(r.topic) && ["holds", "mixed", "failed", "discredited"].includes(r.status) && r.test.title));
  assert.equal(new Set(lib.concepts.map(c => c.term)).size, lib.concepts.length);
});

test("search finds glossary terms and replications", async () => {
  const r = await get("search?q=ego depletion");
  assert.ok(r.results.some(x => x.page === "replications"));
  const g = await get("search?q=heuristic");
  assert.ok(g.results.some(x => x.page === "glossary"));
});
