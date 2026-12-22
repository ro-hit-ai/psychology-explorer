// App shell: loads the guide and topics from the API, then routes on the address hash
// (#biology … #methods, #fallacies, #biases, #myths, #checker, #replications, #glossary,
// #review, #library, #experiments, #search).
import { useEffect, useLayoutEffect, useState } from "react";
import { api } from "./api.js";
import { setGuide } from "./lib/labs.js";
import { Home, Topic, RefPage, Experiments, Search } from "./pages/Pages.jsx";
import { Replications, Library, Glossary, Review } from "./pages/Study.jsx";
import { TopBar, TabBar, Brand, groupsFor } from "./components/Nav.jsx";


function useHash() {
  const [hash, setHash] = useState(() => location.hash.slice(1));
  useEffect(() => {
    const on = () => setHash(location.hash.slice(1));
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const [data, setData] = useState(null);
  const [err, setErr] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    Promise.all([api.guide(), api.topics(), api.library()])
      .then(([guide, { topics, refPages }, lib]) => { setGuide(guide); setData({ guide, topics, refPages, lib }); })
      .catch(() => setErr(true));
  }, []);

  const topic = data?.topics.find(t => t.id === hash);
  const ref = hash === "books" ? null : data?.refPages.find(r => r.id === hash);
  const STUDY = { replications: ["Replications", 190], glossary: ["Glossary", 265], review: ["Flashcards", 205], library: ["Library", 35], books: ["Library", 35] };
  const study = STUDY[hash];

  // Tint the page background with the current layer's hue, and track reading progress.
  useEffect(() => {
    document.body.style.setProperty("--page-h", String(topic?.hue ?? ref?.hue ?? study?.[1] ?? 168));
  }, [topic, ref, study]);
  useEffect(() => {
    const bar = document.querySelector(".progress");
    const on = () => { const h = document.documentElement.scrollHeight - innerHeight; bar?.style.setProperty("--p", h > 0 ? String(Math.min(1, scrollY / h)) : "0"); };
    on(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, [hash, data]);

  useEffect(() => {
    document.title = (topic ? topic.short + " · " : ref ? ref.short + " · " : study ? study[0] + " · " : "") + "Psychology explorer";
  }, [topic, ref, study]);

  // After a page change, jump to a section if a link asked for one, otherwise to the top.
  useLayoutEffect(() => {
    if (!data) return;
    let to = null;
    try { to = sessionStorage.getItem("psyx-to"); sessionStorage.removeItem("psyx-to"); } catch { /* storage off */ }
    const el = to && document.getElementById(to);
    if (el) el.scrollIntoView(); else scrollTo(0, 0);
  }, [hash, data]);

  let page;
  if (err) page = <main className="wrap"><p className="big">The explorer couldn't load its content.</p><p>Check your connection and reload the page.</p></main>;
  else if (!data) page = <main className="wrap"><p className="muted">Loading the explorer…</p></main>;
  else if (topic) page = <Topic key={topic.id} topic={topic} {...data} />;
  else if (ref) page = <RefPage key={ref.id} page={ref} guide={data.guide} />;
  else if (hash === "replications") page = <Replications {...data} />;
  else if (hash === "glossary") page = <Glossary {...data} />;
  else if (hash === "review") page = <Review {...data} />;
  else if (hash === "library" || hash === "books") page = <Library {...data} />;
  else if (hash === "experiments") page = <Experiments {...data} />;
  else if (hash === "search") page = <Search {...data} />;
  else page = <Home {...data} />;

  return (
    <>
      <div className="progress" aria-hidden="true" />
      {data ? <TopBar hash={hash} topics={data.topics} drawer={drawer} setDrawer={setDrawer} /> : <header className="bar"><Brand /></header>}
      {page}
      {data && <TabBar hash={hash} onMenu={() => setDrawer(true)} />}
      <footer className="foot"><div className="wrap foot-grid">
        <div>
          <Brand />
          <p>How do biological, cognitive, psychological and social mechanisms interact to produce human behaviour?</p>
        </div>
        {data && groupsFor(data.topics).map(g => (
          <div key={g.id}>
            <p>{g.label}</p>
            <div className="foot-links">{g.items.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</div>
          </div>
        ))}
        <div>
          <p>Built from “A starter guide to human psychology” (December 2026), with further reading from OpenStax <i>Psychology 2e</i>, the Noba modules and the large replication projects listed in the <a href="#library">library</a>. Evidence labels describe the current state of the evidence, not a final verdict. This is a learning tool, not a psychological assessment.</p>
        </div>
      </div></footer>
    </>
  );
}
