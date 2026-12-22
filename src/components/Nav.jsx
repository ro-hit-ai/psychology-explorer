// Site navigation: grouped menus on wide screens, a drawer and a bottom tab bar on phones.
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Pieces.jsx";

const TOOLS = [
  ["fallacies", "Fallacies", "Spot the broken argument"],
  ["biases", "Biases", "Errors grouped by mechanism"],
  ["myths", "Myths", "Pop psychology, tested"],
  ["checker", "Claim checker", "Judge any headline"]
];
const STUDY = [
  ["replications", "Replication tracker", "Which famous findings survived"],
  ["glossary", "Glossary", "Key ideas in plain words"],
  ["review", "Flashcards", "Spaced review that sticks"],
  ["library", "Library", "Free textbooks and books"],
  ["experiments", "All experiments", "Every lab in one place"]
];

export const groupsFor = topics => [
  { id: "layers", label: "Layers", items: topics.map(t => [t.id, t.short, t.tag, t.n, t.hue]) },
  { id: "tools", label: "Thinking tools", items: TOOLS },
  { id: "study", label: "Study", items: STUDY }
];

const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="9" cy="12" r="3" /><circle cx="22" cy="8" r="3" /><circle cx="24" cy="22" r="3" /><circle cx="11" cy="24" r="3" /><path d="M9 12L22 8L24 22L11 24Z M9 12L24 22" /></svg>
);
export const Brand = () => <a className="brand" href="#"><Logo /><span>Psychology explorer</span></a>;

function Item({ item, hash, close }) {
  const [id, label, note, n, hue] = item;
  return (
    <a href={"#" + id} className={"m-item" + (hash === id ? " on" : "")} onClick={close} style={hue != null ? { "--h": hue } : undefined} aria-current={hash === id ? "page" : undefined}>
      {n != null ? <span className="m-n">{String(n).padStart(2, "0")}</span> : <span className="m-ico"><Icon name={id === "review" ? "review" : id === "experiments" ? "play" : id} /></span>}
      <span><b>{label}</b><small>{note}</small></span>
    </a>
  );
}

export function TopBar({ hash, topics, drawer, setDrawer }) {
  const groups = groupsFor(topics);
  const [open, setOpen] = useState(null); // which desktop menu is open
  const bar = useRef(null);
  const close = () => { setOpen(null); setDrawer(false); };

  // Close menus on navigation, on Escape and on a click outside.
  useEffect(close, [hash]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const key = e => { if (e.key === "Escape") close(); };
    const click = e => { if (bar.current && !bar.current.contains(e.target)) setOpen(null); };
    addEventListener("keydown", key); addEventListener("pointerdown", click);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", click); };
  }, []);
  useEffect(() => { document.body.classList.toggle("locked", drawer); }, [drawer]);

  const inGroup = g => g.items.some(i => i[0] === hash);
  return (
    <>
      <header className="bar" ref={bar}>
        <Brand />
        <nav className="menus" aria-label="Main">
          {groups.map(g => (
            <div key={g.id} className={"menu" + (open === g.id ? " open" : "")}>
              <button className={"menu-btn" + (inGroup(g) ? " here" : "")} aria-expanded={open === g.id} aria-controls={"menu-" + g.id}
                onClick={() => setOpen(open === g.id ? null : g.id)}>
                {g.label}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
              </button>
              <div className={"panel " + g.id} id={"menu-" + g.id} hidden={open !== g.id}>
                {g.id === "layers" && <p className="panel-head">Nine layers, from a single neuron to a whole society</p>}
                <div className="panel-grid">{g.items.map(i => <Item key={i[0]} item={i} hash={hash} close={close} />)}</div>
              </div>
            </div>
          ))}
        </nav>
        <div className="bar-end">
          <a className={"icon-btn" + (hash === "search" ? " on" : "")} href="#search" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg></a>
          <button className="icon-btn burger" aria-label="Open the menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
      </header>

      <div className={"drawer" + (drawer ? " open" : "")} aria-hidden={!drawer} inert={drawer ? undefined : ""}>
        <div className="scrim" onClick={close} />
        <nav className="drawer-in" aria-label="Menu">
          <div className="drawer-top"><Brand /><button className="icon-btn" aria-label="Close the menu" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>
          <a className={"m-item home" + (!hash ? " on" : "")} href="#" onClick={close}><span className="m-ico"><Icon name="everyday" /></span><span><b>Home</b><small>Start here</small></span></a>
          {groups.map(g => (
            <section key={g.id}>
              <h2>{g.label}</h2>
              <div className="drawer-grid">{g.items.map(i => <Item key={i[0]} item={i} hash={hash} close={close} />)}</div>
            </section>
          ))}
        </nav>
      </div>
    </>
  );
}

// Phone-only tab bar for the places people return to most.
export function TabBar({ hash, onMenu }) {
  const tabs = [
    ["", "Home", "everyday"],
    ["review", "Flashcards", "review"],
    ["replications", "Tracker", "replications"],
    ["search", "Search", "search"]
  ];
  return (
    <nav className="tabbar" aria-label="Shortcuts">
      {tabs.map(([id, label, icon]) => (
        <a key={label} href={"#" + id} className={hash === id ? "on" : ""} aria-current={hash === id ? "page" : undefined}>
          {icon === "search" ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg> : <Icon name={icon} />}
          <span>{label}</span>
        </a>
      ))}
      <button onClick={onMenu}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg><span>Menu</span></button>
    </nav>
  );
}
