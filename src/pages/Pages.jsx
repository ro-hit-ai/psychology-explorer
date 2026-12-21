// The app's views: home, a topic layer, a reference page, all experiments, search.
import { useEffect, useState } from "react";
import { Hero, Labs, Quiz, Subs, Blocks, Table, ToLink, strip, slug, splitTitle } from "../components/Pieces.jsx";
import { LABS } from "../lib/labs.js";
import { api, scores } from "../api.js";

export function Home({ guide, topics, refPages }) {
  const intro = guide[0], best = scores.get();
  const done = topics.filter(t => best[t.id] >= 4).length;
  const labelTable = intro.intro.find(b => b.table);
  const labelText = intro.intro.find(b => b.p && b.p.startsWith("A label"));
  return (
    <>
      <Hero art="brain" hue={168} big>
        <p className="kicker">An interactive companion to the psychology starter guide</p>
        <h1>How do neurons, minds and crowds make behaviour?</h1>
        <p className="lede">Nine layers, from a single synapse to a whole society. Each one explains the mechanism, rates the evidence, and gives you something to play with: illusions, classic experiments and simulators.</p>
        <div className="row"><a className="btn" href="#biology">Start at the neuron</a><a className="btn ghost light" href="#experiments">Jump to the experiments</a></div>
      </Hero>
      <main className="wrap">
        <section className="ladder-sec">
          <h2>Nine layers, each explaining the next</h2>
          <p className="muted">{done ? `You've passed ${done} of 9 quizzes on this device.` : "Quiz results are kept on this device only."}</p>
          <ol className="ladder">{topics.map(t => (
            <li key={t.id} style={{ "--h": t.hue }}><a href={"#" + t.id}>
              <span className="n">{t.n}</span><span className="nm">{t.short}</span><span className="tg">{t.tag}</span>
              <span className="pr">{best[t.id] != null ? `${best[t.id]}/${t.questions}` : `${t.labs.length} lab${t.labs.length === 1 ? "" : "s"}`}</span>
            </a></li>
          ))}</ol>
          <p className="arrow">From biology up to society</p>
        </section>
        <section>
          <h2>Every claim carries an evidence label</h2>
          {labelText && <p>{strip(labelText.p)}</p>}
          {labelTable && <Table t={labelTable.table} />}
        </section>
        <section>
          <h2>Tools for thinking</h2>
          <div className="refs">{refPages.map(r => (
            <a key={r.id} className="ref" href={"#" + r.id} style={{ "--h": r.hue }}>
              <h3>{r.short}</h3>
              <p>{strip(guide.find(s => s.title.startsWith(r.find))?.intro.find(b => b.p)?.p || "")}</p>
            </a>
          ))}</div>
        </section>
      </main>
    </>
  );
}

export function Topic({ topic, guide, topics }) {
  const s = guide.find(x => x.title.startsWith(topic.n + "."));
  const [name, tag] = splitTitle(s.title);
  const idx = topics.indexOf(topic), prev = topics[idx - 1], next = topics[idx + 1];
  return (
    <>
      <Hero art={topic.art} hue={topic.hue}>
        <p className="kicker">Layer {topic.n} of 9</p>
        <h1>{name}</h1>
        <p className="sub-h">{tag}</p>
        <p className="lede">{s.intro.map(b => strip(b.p || "")).join(" ")}</p>
      </Hero>
      <nav className="scroll secnav" style={{ "--h": topic.hue }} aria-label="Sections">
        {topic.labs.length > 0 && <ToLink page={topic.id} to="play">Play</ToLink>}
        {s.subs.map(x => <ToLink key={x.title} page={topic.id} to={slug(x.title)}>{x.title.replace("Key studies and evidence status", "Evidence").replace(/:.*/, "")}</ToLink>)}
        <ToLink page={topic.id} to="quiz">Quiz</ToLink>
      </nav>
      <main className="wrap" style={{ "--h": topic.hue }}>
        <Labs ids={topic.labs} />
        <Subs section={s} />
        <section className="quiz" id="quiz"><h2>Check what stuck</h2><Quiz topic={topic} next={next} /></section>
        <nav className="pn">
          {prev ? <a href={"#" + prev.id}><small>Previous layer</small>{prev.short}</a> : <a href="#"><small>Back to</small>All layers</a>}
          {next ? <a className="nx" href={"#" + next.id}><small>Next layer</small>{next.short}</a> : <a className="nx" href="#fallacies"><small>Next</small>Fallacies</a>}
        </nav>
      </main>
    </>
  );
}

export function RefPage({ page, guide }) {
  const s = guide.find(x => x.title.startsWith(page.find));
  const [name, tag] = splitTitle(s.title.replace(", grouped", ": grouped").replace(", explained", ": explained").replace(" and why", ": and why"));
  const sources = page.id === "books" ? guide.find(x => x.title.startsWith("Sources")) : null;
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
        <section className="sub"><Blocks blocks={s.intro.slice(1)} title={s.title} /></section>
        <Subs section={s} />
        {sources && <section className="sub"><h2>{sources.title}</h2><Blocks blocks={sources.intro} /></section>}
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
  const label = id => [...topics, ...refPages].find(x => x.id === id)?.short || id;
  return (
    <>
      <Hero art="scatter" hue={190}>
        <p className="kicker">Search</p>
        <h1>Find any idea in the guide</h1>
        <label className="search-box">Search the guide
          <input id="search-q" type="search" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Try dopamine, Milgram, anchoring or MBTI" />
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
