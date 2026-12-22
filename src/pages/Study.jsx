// Study tools built on the library: the replication tracker, the library of sources,
// the glossary, spaced-repetition flashcards, and the extra sections on each topic page.
import { useEffect, useState } from "react";
import { Hero, SecHead, useReveal } from "../components/Pieces.jsx";
import { cards } from "../api.js";

export const STATUS = {
  holds: { k: "strong", label: "Holds up", bars: 4 },
  mixed: { k: "cont", label: "Mixed or smaller", bars: 2 },
  failed: { k: "weak", label: "Did not replicate", bars: 1 },
  discredited: { k: "hyp", label: "Method discredited", bars: 1 }
};
const shuffle = a => a.map(c => [Math.random(), c]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const LEVELS = { intro: "Start here", deep: "Go deeper", text: "Textbook" };
// A DOI where one was checked, otherwise a search for the exact title.
const paperUrl = p => p.doi ? "https://doi.org/" + p.doi : "https://scholar.google.com/scholar?q=" + encodeURIComponent(`"${p.title}"`);
const ext = { target: "_blank", rel: "noopener noreferrer" };

// One reference: who, when, title (linked), where.
export function Cite({ p }) {
  return (
    <span className="cite">
      {p.by}{p.year ? ` (${p.year})` : ""}{p.title ? ". " : ""}
      {p.title && <a href={paperUrl(p)} {...ext}>{p.title}</a>}
      {p.in ? <>. <i>{p.in}</i>.</> : ""}
    </span>
  );
}

export function RepCard({ r, topics, showTopic }) {
  const s = STATUS[r.status], t = topics.find(x => x.id === r.topic);
  return (
    <article className={"study rep " + s.k}>
      <div className="study-top">
        <span className={"badge " + s.k}>{s.label}</span>
        <span className="meter4" title={s.label}>{[1, 2, 3, 4].map(n => <i key={n} className={n <= s.bars ? "on" : ""} />)}</span>
      </div>
      <h4>{r.name}</h4>
      <p className="claim">{r.claim}</p>
      <p>{r.verdict}</p>
      <details>
        <summary>The two studies</summary>
        <p className="note"><b>Original</b> <Cite p={r.original} /></p>
        <p className="note"><b>Tested by</b> <Cite p={r.test} /></p>
      </details>
      {showTopic && t && <a className="tag-link" href={"#" + t.id} style={{ "--h": t.hue }}>{t.short}</a>}
    </article>
  );
}

/* ---------- replication tracker ---------- */
export function Replications({ lib, topics }) {
  const [status, setStatus] = useState("all");
  const [topic, setTopic] = useState("all");
  useReveal("replications" + status + topic);
  const list = lib.replications.filter(r => (status === "all" || r.status === status) && (topic === "all" || r.topic === topic));
  const count = k => lib.replications.filter(r => r.status === k).length;
  return (
    <>
      <Hero art="scatter" hue={190}>
        <p className="kicker">Replication tracker</p>
        <h1>Which famous findings survived?</h1>
        <p className="lede">Psychology's best-known experiments, each paired with the large repeat that tested it. Some held up well. Some shrank. Some vanished when other labs tried them with bigger samples and plans fixed in advance.</p>
        <div className="stats">{Object.entries(STATUS).map(([k, s]) => (
          <button key={k} className={"stat as-btn " + s.k + (status === k ? " on" : "")} onClick={() => setStatus(status === k ? "all" : k)} aria-pressed={status === k}>
            <b>{count(k)}</b><span>{s.label.toLowerCase()}</span>
          </button>
        ))}</div>
      </Hero>
      <main className="wrap">
        <section>
          <div className="chips" role="group" aria-label="Filter by layer">
            <button className="chip" aria-pressed={topic === "all"} onClick={() => setTopic("all")}>Every layer</button>
            {topics.filter(t => lib.replications.some(r => r.topic === t.id)).map(t => (
              <button key={t.id} className="chip" style={{ "--h": t.hue }} aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>{t.short}</button>
            ))}
          </div>
          <p className="muted">{list.length} finding{list.length === 1 ? "" : "s"}{status !== "all" ? `, ${STATUS[status].label.toLowerCase()}` : ""}. <button className="linkish" onClick={() => { setStatus("all"); setTopic("all"); }} hidden={status === "all" && topic === "all"}>Show all</button></p>
          <div className="studies reps">{list.map(r => <RepCard key={r.id} r={r} topics={topics} showTopic />)}</div>
        </section>
        <section className="sub reveal">
          <SecHead icon="evidence">How to read this</SecHead>
          <div className="cards">
            <article className="card"><h4>A failed repeat is not proof of nothing</h4><p>It means the effect, if it exists, is much smaller or narrower than first reported. Most of these repeats used many labs, thousands of people and analysis plans fixed in advance.</p></article>
            <article className="card"><h4>Why so many shrank</h4><p>Small samples, flexible analysis and journals that prefer surprising results all inflate early findings. The Methods layer explains each of these.</p></article>
            <article className="card"><h4>Look it up yourself</h4><p>The <a href="https://forrt-replications.shinyapps.io/fred_explorer" {...ext}>FReD replication database</a> lists thousands of repeat attempts. Search for any effect you read about.</p></article>
          </div>
        </section>
      </main>
    </>
  );
}

/* ---------- library ---------- */
export function Library({ lib, topics }) {
  useReveal("library");
  const all = [...lib.replications.flatMap(r => [r.original, r.test])].filter(p => p.title)
    .sort((a, b) => a.by.localeCompare(b.by) || (a.year || 0) - (b.year || 0));
  return (
    <>
      <Hero art="aurora" hue={35}>
        <p className="kicker">Library</p>
        <h1>Where to learn more</h1>
        <p className="lede">Free university-level textbooks and courses, the books researchers recommend, and every study cited on this site. Everything here is written fresh for this site. The open textbooks are linked and credited rather than copied.</p>
        <div className="row"><a className="btn" href="#lib-open">Free materials</a><a className="btn ghost light" href="#lib-books">Books by layer</a><a className="btn ghost light" href="#lib-cited">Studies cited</a></div>
      </Hero>
      <main className="wrap">
        <section id="lib-open">
          <SecHead icon="link">Free textbooks, courses and data</SecHead>
          <div className="refs open">{lib.open.map(o => (
            <a key={o.id} className="ref" href={o.url} {...ext} style={{ "--h": 35 }}>
              <span className="kind">{o.kind} · {o.licence}</span>
              <h3>{o.name}</h3>
              <p className="by">{o.by}</p>
              <p>{o.what}</p>
            </a>
          ))}</div>
        </section>
        <section id="lib-books" className="reveal">
          <SecHead icon="books">Books by layer</SecHead>
          <p className="muted" style={{ maxWidth: "70ch" }}>Popular books simplify, and a few claims in older ones have since failed to replicate. The note under each book says where to be careful.</p>
          {topics.map(t => {
            const bs = lib.books.filter(b => b.topic === t.id);
            return bs.length > 0 && (
              <div key={t.id} className="shelf" style={{ "--h": t.hue }}>
                <h3><a href={"#" + t.id}>{String(t.n).padStart(2, "0")} {t.short}</a></h3>
                <div className="books">{bs.map(b => (
                  <article className="book" key={b.title}>
                    <span className="spine">{LEVELS[b.level]} · {b.year}</span>
                    <h4><i>{b.title}</i></h4>
                    <p className="by">{b.by}</p>
                    <p>{b.why}</p>
                  </article>
                ))}</div>
              </div>
            );
          })}
        </section>
        <section id="lib-cited" className="sub reveal">
          <SecHead icon="evidence">Every study cited here</SecHead>
          <p className="muted">Each title opens the paper or a search for it.</p>
          <ol className="refs-list">{all.map((p, k) => <li key={k}><Cite p={p} /></li>)}</ol>
        </section>
        <section className="sub reveal">
          <SecHead icon="reform">About the sources</SecHead>
          <p>OpenStax <i>Psychology 2e</i>, the Noba modules and the MIT and Yale courses are free under Creative Commons licences that allow non-commercial sharing with credit. This site is non-commercial and links to them for further study. Its own text is new, written from the original research and checked against these sources in December 2026.</p>
        </section>
      </main>
    </>
  );
}

/* ---------- glossary ---------- */
export function Glossary({ lib, topics }) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("all");
  const term = q.trim().toLowerCase();
  const list = lib.concepts
    .filter(c => (topic === "all" || c.topic === topic) && (!term || (c.term + " " + c.def).toLowerCase().includes(term)))
    .sort((a, b) => a.term.localeCompare(b.term));
  const letters = [...new Set(list.map(c => c.term[0].toUpperCase()))];
  return (
    <>
      <Hero art="ripples" hue={265}>
        <p className="kicker">Glossary</p>
        <h1>{lib.concepts.length} ideas, in plain words</h1>
        <p className="lede">The key concepts from every layer. Each definition is short enough to remember, and the flashcards turn them into a daily review.</p>
        <label className="search-box">Filter the glossary
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Try memory, bias or dopamine" />
        </label>
        <div className="row"><a className="btn" href="#review">Review as flashcards</a></div>
      </Hero>
      <main className="wrap">
        <div className="chips" role="group" aria-label="Filter by layer">
          <button className="chip" aria-pressed={topic === "all"} onClick={() => setTopic("all")}>Every layer</button>
          {topics.map(t => <button key={t.id} className="chip" style={{ "--h": t.hue }} aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>{t.short}</button>)}
        </div>
        {letters.length > 1 && <nav className="az" aria-label="Jump to letter">{letters.map(l => <a key={l} href={"#g-" + l} onClick={e => { e.preventDefault(); document.getElementById("g-" + l)?.scrollIntoView({ behavior: "smooth" }); }}>{l}</a>)}</nav>}
        {!list.length && <p className="muted">Nothing matched. Try another word.</p>}
        <div className="gloss">{list.map((c, k) => {
          const t = topics.find(x => x.id === c.topic), first = k === 0 || list[k - 1].term[0].toUpperCase() !== c.term[0].toUpperCase();
          return (
            <article key={c.term} className="g-item" style={{ "--h": t.hue }} id={first ? "g-" + c.term[0].toUpperCase() : undefined}>
              <h4>{c.term}</h4>
              <p>{c.def}</p>
              <a className="tag-link" href={"#" + t.id}>{t.short}</a>
            </article>
          );
        })}</div>
      </main>
    </>
  );
}

/* ---------- flashcards ---------- */
export function Review({ lib, topics }) {
  const [topic, setTopic] = useState("all");
  const [tick, setTick] = useState(0);
  const [flip, setFlip] = useState(false);
  const pool = lib.concepts.filter(c => topic === "all" || c.topic === topic);
  // Shuffle once per deck. A missed card goes to the back of the queue.
  const [order, setOrder] = useState([]);
  useEffect(() => { setOrder(shuffle(lib.concepts.filter(c => topic === "all" || c.topic === topic))); }, [topic, lib]);
  const due = order.filter(c => cards.due(c.term));
  const card = due[0], t = card && topics.find(x => x.id === card.topic);
  const state = cards.get();
  const boxes = [0, 1, 2, 3, 4].map(b => pool.filter(c => (state[c.term]?.box ?? -1) === b).length);
  const fresh = pool.filter(c => !state[c.term]).length;
  const mastered = boxes[4];
  const answer = knew => {
    cards.mark(card.term, knew); setFlip(false); setTick(tick + 1);
    setOrder(o => knew ? o.filter(x => x !== card) : [...o.filter(x => x !== card), card]);
  };
  useEffect(() => {
    const on = e => {
      if (!card || e.target.closest("input, textarea, select")) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlip(f => !f); }
      else if (flip && e.key === "1") answer(false);
      else if (flip && e.key === "2") answer(true);
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  });
  const nextDue = pool.map(c => state[c.term]?.next).filter(Boolean).sort((a, b) => a - b)[0];
  return (
    <>
      <Hero art="shards" hue={205}>
        <p className="kicker">Flashcards</p>
        <h1>Remember it next month</h1>
        <p className="lede">Spaced retrieval is one of the best-supported study methods in psychology. Say the definition out loud, flip the card, and be honest. A card you know comes back after 1, 3, 7 and then 21 days. A card you miss comes back today.</p>
        <div className="stats">
          <div className="stat"><b>{due.length}</b><span>due now</span></div>
          <div className="stat"><b>{fresh}</b><span>not seen yet</span></div>
          <div className="stat"><b>{pool.length - fresh - mastered}</b><span>in progress</span></div>
          <div className="stat"><b>{mastered}</b><span>on the 21-day cycle</span></div>
        </div>
      </Hero>
      <main className="wrap">
        <div className="chips" role="group" aria-label="Choose a deck">
          <button className="chip" aria-pressed={topic === "all"} onClick={() => { setTopic("all"); setFlip(false); }}>Every layer</button>
          {topics.map(x => <button key={x.id} className="chip" style={{ "--h": x.hue }} aria-pressed={topic === x.id} onClick={() => { setTopic(x.id); setFlip(false); }}>{x.short}</button>)}
        </div>
        {card ? (
          <section className="deck" style={{ "--h": t.hue }}>
            <button className={"flash-card" + (flip ? " flipped" : "")} onClick={() => setFlip(!flip)} aria-label={flip ? "Show the term" : "Show the definition"}>
              <span className="face front"><small>{t.short}</small><b>{card.term}</b><em>Say what it means, then tap to check</em></span>
              <span className="face back"><small>{card.term}</small><span>{card.def}</span></span>
            </button>
            <div className="row center" aria-live="polite">
              {flip ? <>
                <button className="btn ghost" onClick={() => answer(false)}>Not yet <kbd>1</kbd></button>
                <button className="btn" onClick={() => answer(true)}>I knew it <kbd>2</kbd></button>
              </> : <button className="btn" onClick={() => setFlip(true)}>Show the definition <kbd>Space</kbd></button>}
            </div>
            <p className="muted center">{due.length - 1} more due in this deck.</p>
          </section>
        ) : (
          <section className="deck done">
            <p className="big">All caught up.</p>
            <p>{nextDue ? `The next card in this deck comes back ${new Date(nextDue).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}.` : "Pick another deck to keep going."}</p>
            <div className="row center"><a className="btn ghost" href="#glossary">Browse the glossary</a><a className="btn" href="#replications">See which studies replicated</a></div>
          </section>
        )}
        <section className="sub reveal">
          <SecHead icon="evidence">Why this works</SecHead>
          <p>Pulling an answer out of memory strengthens it more than reading it again (Roediger and Karpicke, 2006), and gaps between reviews make memories last longer (Cepeda and colleagues, 2006). Your progress stays in this browser only.</p>
        </section>
      </main>
    </>
  );
}

/* ---------- extra sections on each topic page ---------- */
export function TopicExtras({ topic, lib, topics }) {
  const concepts = lib.concepts.filter(c => c.topic === topic.id);
  const reps = lib.replications.filter(r => r.topic === topic.id);
  const reads = lib.readings[topic.id] || [];
  const books = lib.books.filter(b => b.topic === topic.id);
  const src = id => lib.open.find(o => o.id === id);
  return (
    <>
      <section className="sub reveal" id="concepts">
        <SecHead icon="glossary">Key concepts</SecHead>
        <div className="gloss small">{concepts.map(c => <article key={c.term} className="g-item"><h4>{c.term}</h4><p>{c.def}</p></article>)}</div>
        <div className="row"><a className="btn ghost" href="#review">Review these as flashcards</a></div>
      </section>
      {reps.length > 0 && (
        <section className="sub reveal" id="replications">
          <SecHead icon="replications">Did it replicate?</SecHead>
          <div className="studies reps">{reps.map(r => <RepCard key={r.id} r={r} topics={topics} />)}</div>
          <div className="row"><a className="btn ghost" href="#replications">See the whole replication tracker</a></div>
        </section>
      )}
      <section className="sub reveal" id="deeper">
        <SecHead icon="books">Go deeper</SecHead>
        <div className="deeper">
          <div>
            <h3>Free to read</h3>
            <ul className="readings">{reads.map(([id, title, url]) => (
              <li key={url}><a href={url} {...ext}>{title}</a><span>{src(id).name}, {src(id).licence}</span></li>
            ))}</ul>
          </div>
          <div>
            <h3>Books</h3>
            <ul className="readings">{books.map(b => (
              <li key={b.title}><b><i>{b.title}</i></b> by {b.by} ({b.year})<span>{LEVELS[b.level]}. {b.why}</span></li>
            ))}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
