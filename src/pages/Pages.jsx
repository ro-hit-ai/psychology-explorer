// The app's views: home, a topic layer, a reference page, all experiments, search.
import { useEffect, useRef, useState } from "react";
import { useScrollSpy, Hero, Labs, Quiz, Subs, Blocks, Table, ToLink, MiniArt, SecHead, Icon, useReveal, strip, slug, splitTitle } from "../components/Pieces.jsx";
import { LABS } from "../lib/labs.js";
import { api, scores, cards } from "../api.js";
import { TopicExtras, STATUS } from "./Study.jsx";

export function Home({ guide, topics, refPages, lib }) {
  const intro = guide[0], best = scores.get();
  const done = topics.filter(t => best[t.id] >= 4).length;
  const labelTable = intro.intro.find(b => b.table);
  const labelText = intro.intro.find(b => b.p && b.p.startsWith("A label"));
  const labs = [...topics, ...refPages].flatMap(t => t.labs.map(id => ({ id, t })));
  const myths = (guide.find(s => s.title.startsWith("Pop psychology"))?.subs[0]?.blocks.find(b => b.table)?.table.rows || []).map(r => strip(r[0]));
  const car = useRef(null);
  const slide = dir => car.current?.scrollBy({ left: dir * car.current.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  useReveal("home");
  return (
    <>
      <Hero art="brain" hue={168} big>
        <p className="kicker">An interactive companion to the psychology starter guide</p>
        <h1>How do neurons, minds and crowds make behaviour?</h1>
        <p className="lede">Nine layers, from a single synapse to a whole society. Each one explains the mechanism, rates the evidence, shows which famous studies survived replication, and gives you something to play with: illusions, classic experiments and simulators.</p>
        <div className="row"><a className="btn" href="#biology">Start at the neuron →</a><a className="btn ghost light" href="#experiments">Jump to the experiments</a></div>
        <div className="stats">
          <div className="stat"><b>9</b><span>layers, biology to society</span></div>
          <div className="stat"><b>{labs.length}</b><span>playable experiments</span></div>
          <div className="stat"><b>{lib.replications.length}</b><span>findings checked for replication</span></div>
          <div className="stat"><b>{lib.concepts.length}</b><span>key concepts to review</span></div>
          <div className="stat"><b>{done}/9</b><span>quizzes passed here</span></div>
        </div>
      </Hero>
      <main className="wrap">
        <section className="reveal">
          <div className="head-row"><h2>Nine layers, each explaining the next</h2></div>
          <div className="flow">Biology <i /> Society</div>
          <div className="gallery">{topics.map(t => (
            <a key={t.id} className="tile" href={"#" + t.id} style={{ "--h": t.hue }}>
              <MiniArt art={t.art} hue={t.hue} />
              <span className="n">{String(t.n).padStart(2, "0")}</span>
              <span className={"pr" + (best[t.id] >= 4 ? " ok" : "")}>{best[t.id] != null ? `Quiz ${best[t.id]}/${t.questions}` : `${t.labs.length} lab${t.labs.length === 1 ? "" : "s"}`}</span>
              <h3>{t.short}</h3>
              <p>{t.tag}</p>
              <span className="go">Explore the layer →</span>
            </a>
          ))}</div>
        </section>
        <section className="reveal">
          <div className="head-row">
            <SecHead icon="play">Experiments to try first</SecHead>
            <div className="car-nav"><button onClick={() => slide(-1)} aria-label="Previous experiments">←</button><button onClick={() => slide(1)} aria-label="More experiments">→</button></div>
          </div>
          <div className="carousel" ref={car}>{labs.map(({ id, t }) => (
            <ToLink key={id} page={t.id} to="play" className="exp" style={{ "--h": t.hue }}>
              <span className="t">{t.short}</span><h4>{LABS[id].title}</h4><p>{LABS[id].line}</p>
            </ToLink>
          ))}</div>
        </section>
      </main>
      {myths.length > 0 && (
        <div className="ticker" aria-label="Popular claims that the evidence does not support">
          <div className="ticker-track">{[...myths, ...myths].map((m, k) => <span key={k} aria-hidden={k >= myths.length}><b>Myth</b>{m}</span>)}</div>
        </div>
      )}
      <main className="wrap">
        <section className="reveal">
          <SecHead icon="evidence">Every claim carries an evidence label</SecHead>
          {labelText && <p className="muted" style={{ maxWidth: "70ch" }}>{strip(labelText.p)}</p>}
          {labelTable && <Table t={labelTable.table} />}
        </section>
        <section className="reveal">
          <SecHead icon="replications">Study like a scientist</SecHead>
          <div className="refs study-tools">
            <a className="ref" href="#replications" style={{ "--h": 190 }}>
              <span className="ico"><Icon name="replications" /></span>
              <h3>Replication tracker</h3>
              <p>{lib.replications.length} famous findings and what happened when big teams repeated them.</p>
              <span className="rep-bar" aria-label="Share of findings by outcome">{Object.keys(STATUS).map(k => <i key={k} className={STATUS[k].k} style={{ flex: lib.replications.filter(r => r.status === k).length }} title={STATUS[k].label} />)}</span>
            </a>
            <a className="ref" href="#glossary" style={{ "--h": 265 }}>
              <span className="ico"><Icon name="glossary" /></span>
              <h3>Glossary</h3>
              <p>{lib.concepts.length} key ideas from every layer, each in a sentence or two.</p>
            </a>
            <a className="ref" href="#review" style={{ "--h": 205 }}>
              <span className="ico"><Icon name="review" /></span>
              <h3>Flashcards</h3>
              <p>{(() => { const n = lib.concepts.filter(c => cards.due(c.term)).length; return `${n} card${n === 1 ? "" : "s"} due. Spaced review, the method memory research supports best.`; })()}</p>
            </a>
            <a className="ref" href="#library" style={{ "--h": 35 }}>
              <span className="ico"><Icon name="library" /></span>
              <h3>Library</h3>
              <p>Free textbooks and courses from OpenStax, Noba, MIT and Yale, plus {lib.books.length} books sorted by layer.</p>
            </a>
          </div>
        </section>
        <section className="reveal">
          <SecHead icon="checker">Tools for thinking</SecHead>
          <div className="refs">{refPages.filter(r => r.id !== "books").map(r => (
            <a key={r.id} className="ref" href={"#" + r.id} style={{ "--h": r.hue }}>
              <span className="ico"><Icon name={r.id} /></span>
              <h3>{r.short}</h3>
              <p>{strip(guide.find(s => s.title.startsWith(r.find))?.intro.find(b => b.p)?.p || "")}</p>
            </a>
          ))}</div>
        </section>
      </main>
    </>
  );
}

export function Topic({ topic, guide, topics, lib }) {
  const s = guide.find(x => x.title.startsWith(topic.n + "."));
  const [name, tag] = splitTitle(s.title);
  const idx = topics.indexOf(topic), prev = topics[idx - 1], next = topics[idx + 1], best = scores.get();
  const takeaways = lib.takeaways?.[topic.id];
  const sections = [
    takeaways && ["summary", "In 30 seconds"],
    topic.labs.length > 0 && ["play", "Play"],
    ...s.subs.map(x => [slug(x.title), x.title.replace("Key studies and evidence status", "Evidence").replace(/:.*/, "")]),
    ["concepts", "Key concepts"],
    lib.replications.some(r => r.topic === topic.id) && ["replications", "Did it replicate?"],
    ["deeper", "Go deeper"],
    ["quiz", "Quiz"]
  ].filter(Boolean);
  const active = useScrollSpy(sections.map(x => x[0]), topic.id);
  useReveal(topic.id);
  return (
    <>
      <Hero art={topic.art} hue={topic.hue}>
        <span className="ghost-n" aria-hidden="true">{String(topic.n).padStart(2, "0")}</span>
        <p className="kicker">Layer {topic.n} of 9</p>
        <h1>{name}</h1>
        <p className="sub-h">{tag}</p>
        <p className="lede">{s.intro.map(b => strip(b.p || "")).join(" ")}</p>
        <nav className="layermap" aria-label="All layers">{topics.map(t => (
          <a key={t.id} href={"#" + t.id} title={t.short} className={t.id === topic.id ? "on" : best[t.id] >= 4 ? "done" : ""} style={{ "--h": t.hue }}>{t.n}</a>
        ))}</nav>
      </Hero>
      <nav className="scroll secnav" style={{ "--h": topic.hue }} aria-label="Sections">
        {sections.map(([id, label]) => <ToLink key={id} page={topic.id} to={id} className={active === id ? "on" : ""}>{label}</ToLink>)}
      </nav>
      <div className="wrap with-toc" style={{ "--h": topic.hue }}>
        <aside className="toc" aria-label="On this page">
          <p className="toc-h">On this page</p>
          <nav>{sections.map(([id, label]) => <ToLink key={id} page={topic.id} to={id} className={active === id ? "on" : ""} aria-current={active === id ? "location" : undefined}>{label}</ToLink>)}</nav>
          <p className="toc-foot">{best[topic.id] != null ? `Your best quiz score: ${best[topic.id]} of ${topic.questions}` : `${topic.questions} quiz questions at the end`}</p>
        </aside>
        <main className="toc-body">
          {takeaways && (
            <section className="takeaways reveal" id="summary">
              <p className="tk-h">In 30 seconds</p>
              <ol>{takeaways.map((t, k) => <li key={k}>{t}</li>)}</ol>
            </section>
          )}
          <Labs ids={topic.labs} />
          <Subs section={s} />
          <TopicExtras topic={topic} lib={lib} topics={topics} />
          <section className="quiz reveal" id="quiz"><SecHead icon="quiz">Check what stuck</SecHead><Quiz topic={topic} next={next} /></section>
          <nav className="pn">
            {prev ? <a href={"#" + prev.id}><small>Previous layer</small>{prev.short}</a> : <a href="#"><small>Back to</small>All layers</a>}
            {next ? <a className="nx" href={"#" + next.id}><small>Next layer</small>{next.short}</a> : <a className="nx" href="#fallacies"><small>Next</small>Fallacies</a>}
          </nav>
        </main>
      </div>
    </>
  );
}

export function RefPage({ page, guide }) {
  const s = guide.find(x => x.title.startsWith(page.find));
  const [name, tag] = splitTitle(s.title.replace(", grouped", ": grouped").replace(", explained", ": explained").replace(" and why", ": and why"));
  const sources = page.id === "books" ? guide.find(x => x.title.startsWith("Sources")) : null;
  useReveal(page.id);
  return (
    <>
      <Hero art={page.art} hue={page.hue}>
        <p className="kicker">Tools for thinking</p>
        <h1>{name}</h1>
        {tag && <p className="sub-h">{tag}</p>}
        <p className="lede">{strip(s.intro.find(b => b.p)?.p || "")}</p>
      </Hero>
      <main className="wrap" style={{ "--h": page.hue }}>
        <Labs ids={page.labs} />
        {s.intro.length > 1 && <section className="sub reveal"><Blocks blocks={s.intro.slice(1)} title={s.title} /></section>}
        <Subs section={s} />
        {sources && <section className="sub reveal"><SecHead icon="evidence">{sources.title}</SecHead><Blocks blocks={sources.intro} /></section>}
      </main>
    </>
  );
}

export function Experiments({ topics, refPages }) {
  const all = [...topics, ...refPages].flatMap(t => t.labs.map(id => ({ id, t })));
  return (
    <>
      <Hero art="eye" hue={28}>
        <p className="kicker">All experiments</p>
        <h1>Fool your own brain</h1>
        <p className="lede">{all.length} illusions, classic studies and simulators. Each one shows a mechanism working, with a line on why it happens.</p>
      </Hero>
      <main className="wrap">
        <div className="lab-index">{all.map(({ id, t }) => (
          <ToLink key={id} page={t.id} to="play" style={{ "--h": t.hue }}><span>{t.short}</span>{LABS[id].title}</ToLink>
        ))}</div>
      </main>
    </>
  );
}

export function Search({ topics, refPages }) {
  const [q, setQ] = useState("");
  const [res, setRes] = useState(null);
  useEffect(() => {
    if (q.trim().length < 3) { setRes(null); return; }
    const t = setTimeout(() => api.search(q).then(setRes).catch(() => setRes({ results: [], error: true })), 250);
    return () => clearTimeout(t);
  }, [q]);
  const label = id => [...topics, ...refPages].find(x => x.id === id)?.short || { glossary: "Glossary", replications: "Replication tracker" }[id] || id;
  return (
    <>
      <Hero art="scatter" hue={190}>
        <p className="kicker">Search</p>
        <h1>Find any idea in the guide</h1>
        <label className="search-box">Search the guide
          <input id="search-q" type="search" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Try dopamine, Milgram, ego depletion or MBTI" />
        </label>
      </Hero>
      <main className="wrap">
        {res?.error && <p className="out">Search couldn't reach the server. Try again in a moment.</p>}
        {res && !res.error && <p className="muted">{res.total ? `${res.total} match${res.total === 1 ? "" : "es"}${res.total > res.results.length ? `, showing ${res.results.length}` : ""}.` : "Nothing matched. Try another word."}</p>}
        <div className="results">{res?.results.map((r, k) => (
          <a key={k} className="result" href={"#" + r.page}>
            <span className="where">{label(r.page)}{r.sub ? ` · ${r.sub}` : ""}</span>
            <span>…{r.text}…</span>
          </a>
        ))}</div>
      </main>
    </>
  );
}
