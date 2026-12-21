// Shared building blocks: hero art, labs, the quiz, and the guide's text blocks.
import { useEffect, useRef, useState } from "react";
import { mount } from "../lib/art.js";
import { LABS } from "../lib/labs.js";
import { api, scores } from "../api.js";

export const strip = s => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
export const slug = t => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
export const splitTitle = t => { const i = t.indexOf(":"); return i > 0 ? [t.slice(0, i).replace(/^\d+\.\s*/, ""), t.slice(i + 1).trim()] : [t, ""]; };

// Guide text is converted from the source document with its markup already escaped.
const Html = ({ as: Tag = "span", html, ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;

/* ---------- hero ---------- */
export function Hero({ art, hue, big, children }) {
  const ref = useRef(null);
  useEffect(() => mount(ref.current, art, hue), [art, hue]);
  return (
    <header className={"hero" + (big ? " big" : "")} style={{ "--h": hue }}>
      <canvas ref={ref} className="art" aria-hidden="true" />
      <div className="hero-in">{children}</div>
    </header>
  );
}

/* ---------- labs ---------- */
const labState = {};
export function Lab({ id }) {
  const ref = useRef(null);
  const lab = LABS[id];
  useEffect(() => {
    let stop;
    try { stop = lab.run(ref.current, labState); }
    catch (e) { ref.current.textContent = "This lab couldn't start."; console.error(e); }
    return () => { if (typeof stop === "function") stop(); if (ref.current) ref.current.innerHTML = ""; };
  }, [lab]);
  return (
    <article className="lab">
      <h3>{lab.title}</h3>
      <p className="line">{lab.line}</p>
      <div className="lab-body" ref={ref} />
    </article>
  );
}

export function Labs({ ids }) {
  if (!ids?.length) return null;
  return (
    <section className="labs" id="play">
      <h2>Play with it</h2>
      <div className="lab-grid">{ids.map(id => <Lab key={id} id={id} />)}</div>
    </section>
  );
}

/* ---------- quiz: questions come from the API, answers are checked by it ---------- */
export function Quiz({ topic, next }) {
  const [quiz, setQuiz] = useState(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [final, setFinal] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    setQuiz(null); setI(0); setAnswers([]); setResult(null); setFinal(null); setErr("");
    api.quiz(topic.id).then(setQuiz).catch(() => setErr("The quiz couldn't load. Check your connection and reload the page."));
  }, [topic.id]);

  if (err) return <p className="out">{err}</p>;
  if (!quiz) return <p className="muted">Loading questions…</p>;

  const restart = () => { setI(0); setAnswers([]); setResult(null); setFinal(null); };
  if (final) {
    return (
      <div>
        <p className="big">{final.score} of {final.total}.</p>
        <p>{final.verdict}</p>
        <div className="row">
          <button className="btn ghost" onClick={restart}>Try again</button>
          {next && <a className="btn" href={"#" + next.id}>Next: {next.short}</a>}
        </div>
      </div>
    );
  }

  const q = quiz.questions[i];
  const choose = k => {
    if (result) return;
    const a = [...answers]; a[i] = k; setAnswers(a);
    setResult({ pending: true, choice: k });
    api.check(topic.id, i, k)
      .then(r => setResult({ ...r, choice: k }))
      .catch(() => setResult({ error: true, choice: k }));
  };
  const advance = () => {
    if (i + 1 < quiz.questions.length) { setI(i + 1); setResult(null); return; }
    api.score(topic.id, answers).then(r => { scores.set(topic.id, r.score); setFinal(r); })
      .catch(() => setErr("Your score couldn't be checked. Reload the page to try again."));
  };
  const cls = k => !result || result.pending || result.error ? "opt" : "opt " + (k === result.answer ? "right" : k === result.choice ? "wrong" : "dim");

  return (
    <div>
      <div className="dots">{quiz.questions.map((_, k) => <span key={k} className={k < i ? "done" : k === i ? "now" : ""} />)}</div>
      <p className="qq">{q.q}</p>
      <div className="opts">{q.a.map((a, k) => <button key={k} className={cls(k)} onClick={() => choose(k)}>{a}</button>)}</div>
      <p className="out" aria-live="polite">
        {result?.pending && "Checking…"}
        {result?.error && "That answer couldn't be checked. Try again in a moment."}
        {result && !result.pending && !result.error && <><b>{result.correct ? "Right." : "Not quite."}</b> {result.why} </>}
        {result && !result.pending && <button className="btn ghost" onClick={advance}>{i + 1 < quiz.questions.length ? "Next question" : "See score"}</button>}
      </p>
    </div>
  );
}

/* ---------- guide text ---------- */
function badge(s) {
  const t = strip(s).trim(), l = t.toLowerCase();
  const k = l.startsWith("strong") ? "strong" : l.startsWith("moderate") || l.startsWith("overstated") ? "mod" : l.startsWith("contested") ? "cont" : l.startsWith("hypothesis") ? "hyp" : "weak";
  const i = t.search(/[:(]/);
  return { k, head: i > 0 ? t.slice(0, i).trim() : t, rest: i > 0 ? t.slice(i).replace(/^:\s*/, "") : "" };
}

export function Table({ t }) {
  const h = t.head.map(strip), si = h.indexOf("Status");
  if (si >= 0) {
    const claim = h[0] === "Claim";
    return (
      <div className="studies">{t.rows.map((r, k) => {
        const b = badge(r[si]);
        return (
          <article className="study" key={k}>
            <span className={"badge " + b.k}>{b.head}</span>
            <Html as="h4" html={r[0]} />
            <Html as="p" html={(claim ? r[2] : r[1]) || ""} />
            {b.rest && <p className="note">{b.rest}</p>}
          </article>
        );
      })}</div>
    );
  }
  if (h[0] === "Fallacy") return <div className="cards">{t.rows.map((r, k) => <article className="card" key={k}><Html as="h4" html={r[0]} /><Html as="p" html={r[1]} /><Html as="p" className="ex" html={r[2]} /></article>)}</div>;
  if (h[1] === "Book") return <div className="books">{t.rows.map((r, k) => { const [title, by] = r[1].split(" by "); return <article className="book" key={k}><Html className="spine" html={r[0]} /><Html as="h4" html={title} /><Html as="p" className="by" html={by || ""} /><Html as="p" html={r[2]} /></article>; })}</div>;
  if (h[0] === "Label") return <div className="labels">{t.rows.map((r, k) => <div key={k}><span className={"badge " + badge(r[0]).k}>{strip(r[0])}</span><Html as="p" html={r[1]} /></div>)}</div>;
  return (
    <div className="scroll"><table className="stack">
      <thead><tr>{h.map((x, k) => <th key={k}>{x}</th>)}</tr></thead>
      <tbody>{t.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <Html as="td" key={j} data-l={h[j]} html={c} />)}</tr>)}</tbody>
    </table></div>
  );
}

export function Blocks({ blocks, title = "" }) {
  const t = title.toLowerCase();
  return blocks.map((b, k) => {
    if (b.p) return <Html as="p" key={k} html={b.p} />;
    if (b.table) return <Table key={k} t={b.table} />;
    if (!b.ul) return null;
    if (/mechanism|explanations|interests|reforms|spread/.test(t) && b.ul.every(x => /^<b>/.test(x)))
      return <div className="cards" key={k}>{b.ul.map((x, j) => { const m = x.match(/^<b>(.*?)<\/b>\s*(.*)$/s); return <article className="card" key={j}><Html as="h4" html={m[1].replace(/:$/, "")} /><Html as="p" html={m[2]} /></article>; })}</div>;
    if (/explanations|reforms|interests|spread|why myths/.test(t))
      return <div className="cards" key={k}>{b.ul.map((x, j) => { const [h, p] = splitTitle(strip(x)); return <article className="card" key={j}><h4>{h}</h4><p>{p}</p></article>; })}</div>;
    if (/open questions/.test(t)) return <ul className="qs" key={k}>{b.ul.map((x, j) => <Html as="li" key={j} html={x} />)}</ul>;
    return <ul key={k}>{b.ul.map((x, j) => <Html as="li" key={j} html={x} />)}</ul>;
  });
}

export function Subs({ section }) {
  return section.subs.map(x => (
    <section key={x.title} className={"sub" + (/everyday example/i.test(x.title) ? " every" : "")} id={slug(x.title)}>
      <h2>{x.title.replace("Key studies and evidence status", "Evidence, and how well it has held up")}</h2>
      <Blocks blocks={x.blocks} title={x.title} />
    </section>
  ));
}

// A link to a section on a page: scrolls there, on this page or after opening another.
export function ToLink({ page, to, children, ...rest }) {
  const go = e => {
    const here = (location.hash.slice(1) || "") === page;
    if (here) {
      e.preventDefault();
      document.getElementById(to)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    } else {
      try { sessionStorage.setItem("psyx-to", to); } catch { /* storage off */ }
    }
  };
  return <a href={"#" + page} onClick={go} {...rest}>{children}</a>;
}
