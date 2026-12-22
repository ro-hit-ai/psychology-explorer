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

// A small animated picture for a card.
export function MiniArt({ art, hue }) {
  const ref = useRef(null);
  useEffect(() => mount(ref.current, art, hue), [art, hue]);
  return <canvas ref={ref} aria-hidden="true" />;
}

// Fade sections in as they scroll into view. Call once per page with a value that changes per page.
export function useReveal(dep) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const t = setTimeout(() => document.querySelectorAll("main .reveal:not(.in)").forEach(el => io.observe(el)), 30);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [dep]);
}

// Which section is in view, for the contents list. ids: section element ids.
export function useScrollSpy(ids, dep) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target.id, e.isIntersecting));
      const first = ids.find(id => seen.get(id));
      if (first) setActive(first);
    }, { rootMargin: "-25% 0px -65% 0px" });
    const t = setTimeout(() => ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); }), 60);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [dep]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

// Line icons for section headings and tools.
const ICONS = {
  mechanism: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z",
  evidence: "M4 20h16M7 16V10M12 16V5M17 16v-8",
  debate: "M4 6h10v7H8l-4 3zM10 13v2h6l4 3v-9h-6",
  question: "M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.2-1.5 2.4M12 18h.01M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z",
  everyday: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  play: "M8 5v14l11-7z",
  quiz: "M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11",
  design: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  reform: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z",
  fallacies: "M12 3l9 16H3zM12 10v4M12 17h.01",
  biases: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
  myths: "M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z",
  checker: "M4 6h16M4 12h10M4 18h7M17 15l2 2 4-4",
  books: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7",
  library: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7",
  replications: "M4 12a8 8 0 0 1 14-5.3M20 3v4h-4M20 12a8 8 0 0 1-14 5.3M4 21v-4h4",
  glossary: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4",
  review: "M3 8h13v12H3zM7 4h14v12"
};
export function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name] || ICONS.mechanism} /></svg>;
}
const iconFor = t => {
  const l = t.toLowerCase();
  return l.includes("mechanism") ? "mechanism" : l.includes("evidence") || l.includes("key ") ? "evidence"
    : l.includes("competing") ? "debate" : l.includes("open q") ? "question" : l.includes("everyday") ? "everyday"
    : l.includes("interest") ? "link" : l.includes("design") ? "design" : l.includes("reform") ? "reform"
    : l.includes("group") || l.includes("trap") ? "fallacies" : l.includes("myth") ? "myths" : l.includes("flag") ? "checker" : "biases";
};
export function SecHead({ icon, children }) {
  return <div className="sec-head"><span className="sec-ico"><Icon name={icon} /></span><h2>{children}</h2></div>;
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
    <section className="labs reveal" id="play">
      <SecHead icon="play">Play with it</SecHead>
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
        <ScoreBurst win={final.score >= 4} />
        <div className="score-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle className="bg" cx="60" cy="60" r="50" /><circle className="fg" cx="60" cy="60" r="50" strokeDasharray="314.2" strokeDashoffset={314.2 * (1 - final.score / final.total)} /></svg>
          <div><p className="big">{final.score} of {final.total}</p><p>{final.verdict}</p></div>
        </div>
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

function ScoreBurst({ win }) {
  if (!win || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const colors = ["#ff5a3c", "#4fd18b", "#6fa8ff", "#f2b04a", "#b9a1ff"];
  return (
    <div className="burst" aria-hidden="true">{Array.from({ length: 36 }, (_, k) => {
      const a = (k / 36) * Math.PI * 2, d = 160 + (k % 5) * 40;
      return <i key={k} style={{ "--c": colors[k % 5], "--x": `${Math.cos(a) * d}px`, "--y": `${Math.sin(a) * d}px`, "--r": `${k * 47}deg` }} />;
    })}</div>
  );
}

/* ---------- guide text ---------- */
const LEVEL = { strong: 4, mod: 3, cont: 2, hyp: 2, weak: 1 };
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
          <article className={"study " + b.k} key={k}>
            <div className="study-top">
              <span className={"badge " + b.k}>{b.head}</span>
              <span className="meter4" title={b.head + " evidence"}>{[1, 2, 3, 4].map(n => <i key={n} className={n <= LEVEL[b.k] ? "on" : ""} />)}</span>
            </div>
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
      return <div className={"cards" + (/mechanism|reforms/.test(t) ? " num" : "")} key={k}>{b.ul.map((x, j) => { const m = x.match(/^<b>(.*?)<\/b>\s*(.*)$/s); return <article className="card" key={j}><Html as="h4" html={m[1].replace(/:$/, "")} /><Html as="p" html={m[2]} /></article>; })}</div>;
    if (/explanations|reforms|interests|spread|why myths/.test(t))
      return <div className="cards" key={k}>{b.ul.map((x, j) => { const [h, p] = splitTitle(strip(x)); return <article className="card" key={j}><h4>{h}</h4><p>{p}</p></article>; })}</div>;
    if (/open questions/.test(t)) return <ul className="qs" key={k}>{b.ul.map((x, j) => <Html as="li" key={j} html={x} />)}</ul>;
    return <ul key={k}>{b.ul.map((x, j) => <Html as="li" key={j} html={x} />)}</ul>;
  });
}

export function Subs({ section }) {
  return section.subs.map(x => (
    <section key={x.title} className={"sub reveal" + (/everyday example/i.test(x.title) ? " every" : "")} id={slug(x.title)}>
      {/everyday example/i.test(x.title) ? <h2>{x.title}</h2> : <SecHead icon={iconFor(x.title)}>{x.title.replace("Key studies and evidence status", "Evidence, and how well it has held up")}</SecHead>}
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
