// The Psychology explorer API. Plain functions over the data modules, shared by
// the Netlify Function (production) and the local Node server (development).
import GUIDE from "../data/guide.mjs";
import { TOPICS, REF_PAGES } from "../data/topics.mjs";
import { OPEN, READINGS, BOOKS, CONCEPTS, REPLICATIONS, TAKEAWAYS } from "../data/library.mjs";

const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...extra }
  });
const cached = { "cache-control": "public, max-age=300" };

// Topic list for menus and the home page: no quiz answers.
function topicSummaries() {
  return {
    topics: TOPICS.map(({ quiz, ...t }) => ({ ...t, questions: quiz.length })),
    refPages: REF_PAGES
  };
}

// Questions only. The right answer and its explanation stay here.
function quizFor(id) {
  const t = TOPICS.find(x => x.id === id);
  if (!t) return null;
  return { id: t.id, title: t.short, questions: t.quiz.map(({ q, a }) => ({ q, a })) };
}

function checkAnswer(id, index, choice) {
  const t = TOPICS.find(x => x.id === id);
  const q = t?.quiz[index];
  if (!q || !Number.isInteger(choice) || choice < 0 || choice >= q.a.length) return null;
  return { correct: choice === q.c, answer: q.c, why: q.why };
}

// Score a whole attempt at once: { answers: [choice, ...] }.
function scoreQuiz(id, answers) {
  const t = TOPICS.find(x => x.id === id);
  if (!t || !Array.isArray(answers)) return null;
  const marks = t.quiz.map((q, i) => answers[i] === q.c);
  const score = marks.filter(Boolean).length;
  const verdict = score === t.quiz.length ? "Every one. This layer is yours."
    : score >= 3 ? "Solid. The explanations cover the ones you missed."
    : "Worth another pass through the mechanisms.";
  return { score, total: t.quiz.length, marks, verdict };
}

// Plain-text search across every section of the guide.
function search(q) {
  const term = String(q || "").trim().toLowerCase();
  if (term.length < 3) return { results: [] };
  const strip = s => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
  const page = title => {
    const n = parseInt(title, 10);
    if (n) return TOPICS.find(t => t.n === n)?.id;
    return REF_PAGES.find(r => title.startsWith(r.find))?.id || (title.startsWith("Sources") ? "books" : null);
  };
  const results = [];
  for (const sec of GUIDE) {
    const id = page(sec.title);
    if (!id) continue;
    const walk = (blocks, sub) => blocks.forEach(b => {
      const texts = b.p ? [b.p] : b.ul ? b.ul : b.table ? b.table.rows.map(r => r.join(" · ")) : [];
      for (const t of texts) {
        const plain = strip(t), at = plain.toLowerCase().indexOf(term);
        if (at >= 0) results.push({ page: id, section: sec.title, sub, text: plain.slice(Math.max(0, at - 70), at + 130) });
      }
    });
    walk(sec.intro, "");
    sec.subs.forEach(s => walk(s.blocks, s.title));
  }
  // Glossary terms and the replication tracker are searchable too.
  for (const c of CONCEPTS) {
    const plain = `${c.term}: ${c.def}`, at = plain.toLowerCase().indexOf(term);
    if (at >= 0) results.unshift({ page: "glossary", section: "Glossary", sub: c.term, text: plain });
  }
  for (const r of REPLICATIONS) {
    const plain = `${r.name}. ${r.claim} ${r.verdict}`, at = plain.toLowerCase().indexOf(term);
    if (at >= 0) results.unshift({ page: "replications", section: "Replication tracker", sub: r.name, text: plain.slice(Math.max(0, at - 70), at + 130) });
  }
  return { results: results.slice(0, 40), total: results.length };
}

// Route a request whose path starts with /api.
export async function handle(req) {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  try {
    if (req.method === "GET") {
      if (!parts.length || parts[0] === "health") return json({ ok: true, topics: TOPICS.length });
      if (parts[0] === "topics") return json(topicSummaries(), 200, cached);
      if (parts[0] === "guide") return json(GUIDE, 200, cached);
      if (parts[0] === "library") return json({ open: OPEN, readings: READINGS, books: BOOKS, concepts: CONCEPTS, replications: REPLICATIONS, takeaways: TAKEAWAYS }, 200, cached);
      if (parts[0] === "search") return json(search(url.searchParams.get("q")));
      if (parts[0] === "quiz" && parts[1]) {
        const q = quizFor(parts[1]);
        return q ? json(q, 200, cached) : json({ error: "No quiz for that topic" }, 404);
      }
    }
    if (req.method === "POST" && parts[0] === "quiz" && parts[1]) {
      const body = await req.json().catch(() => ({}));
      if (parts[2] === "check") {
        const r = checkAnswer(parts[1], body.index, body.choice);
        return r ? json(r) : json({ error: "Unknown question or choice" }, 400);
      }
      if (parts[2] === "score") {
        const r = scoreQuiz(parts[1], body.answers);
        return r ? json(r) : json({ error: "Unknown topic or answers" }, 400);
      }
    }
    return json({ error: "Not found" }, 404);
  } catch (e) {
    return json({ error: "Something went wrong" }, 500);
  }
}
