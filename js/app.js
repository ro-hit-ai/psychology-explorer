/* Page rendering and routing. Views are chosen by a plain #name in the address:
   #biology, #perception … #methods, #fallacies, #biases, #myths, #checker, #books, #experiments.
   No hash shows the home page. */
{
  const G = window.GUIDE, TOP = window.TOPICS, REF = window.REF_PAGES, LABS = window.LABS;
  const view = document.getElementById("view");
  const state = window.claude?.hot?.data || {};
  let cleanups = [];

  const store = {
    get() { try { return JSON.parse(localStorage.getItem("psyx-quiz") || "{}"); } catch { return {}; } },
    set(id, v) { try { const s = store.get(); s[id] = Math.max(s[id] || 0, v); localStorage.setItem("psyx-quiz", JSON.stringify(s)); } catch { } }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, "");
  const sec = n => G.find(s => s.title.startsWith(n + "."));
  const split = t => { const i = t.indexOf(":"); return i > 0 ? [t.slice(0, i).replace(/^\d+\.\s*/, ""), t.slice(i + 1).trim()] : [t, ""]; };
  const slug = t => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);

  function badge(s) {
    const t = strip(s).trim(), l = t.toLowerCase();
    const k = l.startsWith("strong") ? "strong" : l.startsWith("moderate") ? "mod" : l.startsWith("contested") ? "cont" : l.startsWith("hypothesis") ? "hyp" : l.startsWith("overstated") ? "mod" : "weak";
    const i = t.search(/[:(]/), head = i > 0 ? t.slice(0, i).trim() : t, rest = i > 0 ? t.slice(i).replace(/^:\s*/, "") : "";
    return { k, head, rest };
  }

  /* ---------- blocks ---------- */
  function table(tb) {
    const h = tb.head.map(strip), si = h.indexOf("Status");
    if (si >= 0) {
      const claim = h[0] === "Claim";
      return `<div class="studies">${tb.rows.map(r => {
        const b = badge(r[si]), body = claim ? r[2] : r[1];
        return `<article class="study"><span class="badge ${b.k}">${esc(b.head)}</span><h4>${r[0]}</h4><p>${body || ""}</p>${b.rest ? `<p class="note">${b.rest}</p>` : ""}</article>`;
      }).join("")}</div>`;
    }
    if (h[0] === "Fallacy") return `<div class="cards three">${tb.rows.map(r => `<article class="card"><h4>${r[0]}</h4><p>${r[1]}</p><p class="ex">${r[2]}</p></article>`).join("")}</div>`;
    if (h[1] === "Book") return `<div class="books">${tb.rows.map(r => { const [t, by] = r[1].split(" by "); return `<article class="book"><span class="spine">${r[0]}</span><h4>${t}</h4><p class="by">${by || ""}</p><p>${r[2]}</p></article>`; }).join("")}</div>`;
    if (h[0] === "Label") return `<div class="labels">${tb.rows.map(r => `<div><span class="badge ${badge(r[0]).k}">${r[0]}</span><p>${r[1]}</p></div>`).join("")}</div>`;
    return `<div class="scroll"><table class="stack"><thead><tr>${tb.head.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${tb.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function blocks(bs, title = "") {
    return bs.map(b => {
      if (b.p) return `<p>${b.p}</p>`;
      if (b.table) return table(b.table);
      if (b.ul) {
        const t = title.toLowerCase();
        if (/mechanism|explanations|interests|reforms|spread/.test(t) && b.ul.every(x => /^<b>/.test(x)))
          return `<div class="cards">${b.ul.map(x => { const m = x.match(/^<b>(.*?)<\/b>\s*(.*)$/s); return `<article class="card"><h4>${m[1].replace(/:$/, "")}</h4><p>${m[2]}</p></article>`; }).join("")}</div>`;
        if (/explanations|reforms|interests|spread|why myths/.test(t))
          return `<div class="cards">${b.ul.map(x => { const [h, p] = split(strip(x)); return `<article class="card"><h4>${esc(h)}</h4><p>${esc(p)}</p></article>`; }).join("")}</div>`;
        if (/open questions/.test(t)) return `<ul class="qs">${b.ul.map(x => `<li>${x}</li>`).join("")}</ul>`;
        return `<ul>${b.ul.map(x => `<li>${x}</li>`).join("")}</ul>`;
      }
      return "";
    }).join("");
  }
  function subs(s) {
    return s.subs.map(x => {
      const t = x.title, every = /everyday example/i.test(t);
      return `<section class="sub${every ? " every" : ""}" id="${slug(t)}"><h2>${esc(t.replace("Key studies and evidence status", "Evidence, and how well it has held up"))}</h2>${blocks(x.blocks, t)}</section>`;
    }).join("");
  }

  /* ---------- pieces ---------- */
  function hero(kind, hue, inner, big) {
    return `<header class="hero${big ? " big" : ""}" style="--h:${hue}"><canvas class="art" data-art="${kind}" data-hue="${hue}" aria-hidden="true"></canvas><div class="hero-in">${inner}</div></header>`;
  }
  function labsHtml(ids) {
    if (!ids.length) return "";
    return `<section class="labs" id="play"><h2>Play with it</h2><div class="lab-grid">${ids.map(id => `<article class="lab" data-lab="${id}"><h3>${esc(LABS[id].title)}</h3><p class="line">${esc(LABS[id].line)}</p><div class="lab-body"></div></article>`).join("")}</div></section>`;
  }
  function quizHtml(t) {
    return `<section class="quiz" id="quiz" data-topic="${t.id}"><h2>Check what stuck</h2><div class="quiz-body"></div></section>`;
  }
  function runQuiz(el, t) {
    let i = 0, score = 0;
    const step = () => {
      if (i >= t.quiz.length) {
        store.set(t.id, score);
        el.innerHTML = `<p class="big">${score} of ${t.quiz.length}.</p><p>${score === t.quiz.length ? "Every one. This layer is yours." : score >= 3 ? "Solid. The explanations above cover the ones you missed." : "Worth another pass through the mechanisms above."}</p><div class="row"><button class="btn ghost" data-a>Try again</button>${next(t) ? `<a class="btn" href="#${next(t).id}">Next: ${esc(next(t).short)}</a>` : ""}</div>`;
        el.querySelector("[data-a]").onclick = () => { i = 0; score = 0; step(); };
        return;
      }
      const q = t.quiz[i];
      el.innerHTML = `<div class="dots">${t.quiz.map((_, k) => `<span class="${k < i ? "done" : k === i ? "now" : ""}"></span>`).join("")}</div><p class="qq">${esc(q.q)}</p><div class="opts">${q.a.map((a, k) => `<button class="opt" data-k="${k}">${esc(a)}</button>`).join("")}</div><p class="out" aria-live="polite"></p>`;
      el.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (el.dataset.lock) return; el.dataset.lock = 1;
        const ok = +b.dataset.k === q.c; if (ok) score++;
        el.querySelectorAll(".opt").forEach(x => x.classList.add(+x.dataset.k === q.c ? "right" : x === b ? "wrong" : "dim"));
        el.querySelector(".out").innerHTML = `<b>${ok ? "Right." : "Not quite."}</b> ${esc(q.why)} <button class="btn ghost" data-n>${i + 1 < t.quiz.length ? "Next question" : "See score"}</button>`;
        el.querySelector("[data-n]").onclick = () => { delete el.dataset.lock; i++; step(); };
      });
    };
    step();
  }
  const next = t => TOP[TOP.indexOf(t) + 1];
  const prev = t => TOP[TOP.indexOf(t) - 1];

  /* ---------- views ---------- */
  function home() {
    const intro = G[0], scores = store.get(), done = TOP.filter(t => scores[t.id] >= 4).length;
    const labelTable = intro.intro.find(b => b.table);
    return hero("brain", 168, `<p class="kicker">An interactive companion to your psychology guide</p>
      <h1>How do neurons, minds and crowds make behaviour?</h1>
      <p class="lede">Nine layers, from a single synapse to a whole society. Each one explains the mechanism, rates the evidence, and gives you something to play with: illusions, classic experiments and simulators.</p>
      <div class="row"><a class="btn" href="#biology">Start at the neuron</a><a class="btn ghost light" href="#experiments">Jump to the experiments</a></div>`, true) +
      `<main class="wrap">
      <section class="ladder-sec"><h2>Nine layers, each explaining the next</h2><p class="muted">${done ? `You've passed ${done} of 9 quizzes on this device.` : "Quiz results are kept on this device only."}</p>
      <ol class="ladder">${TOP.map(t => { const s = scores[t.id]; return `<li style="--h:${t.hue}"><a href="#${t.id}"><span class="n">${t.n}</span><span class="nm">${esc(t.short)}</span><span class="tg">${esc(t.tag)}</span><span class="pr">${s != null ? `${s}/5` : `${t.labs.length} lab${t.labs.length === 1 ? "" : "s"}`}</span></a></li>`; }).join("")}</ol>
      <p class="arrow">From biology up to society</p></section>
      <section><h2>Every claim carries an evidence label</h2><p>${strip(intro.intro.find(b => b.p && b.p.startsWith("A label")).p)}</p>${labelTable ? table(labelTable.table) : ""}</section>
      <section><h2>Tools for thinking</h2><div class="refs">${REF.map(r => `<a class="ref" href="#${r.id}" style="--h:${r.hue}"><h3>${esc(r.short)}</h3><p>${esc(strip(G.find(s => s.title.startsWith(r.find)).intro.find(b => b.p)?.p || ""))}</p></a>`).join("")}</div></section>
      </main>`;
  }
  function topic(t) {
    const s = sec(t.n), [name, tag] = split(s.title), sb = s.subs.map(x => `<a href="#${t.id}" data-to="${slug(x.title)}">${esc(x.title.replace("Key studies and evidence status", "Evidence").replace(/:.*/, ""))}</a>`).join("");
    return hero(t.art, t.hue, `<p class="kicker">Layer ${t.n} of 9</p><h1>${esc(name)}</h1><p class="sub-h">${esc(tag)}</p><p class="lede">${s.intro.map(b => strip(b.p || "")).join(" ")}</p>`) +
      `<nav class="scroll secnav" style="--h:${t.hue}">${t.labs.length ? `<a href="#${t.id}" data-to="play">Play</a>` : ""}${sb}<a href="#${t.id}" data-to="quiz">Quiz</a></nav>
      <main class="wrap" style="--h:${t.hue}">${labsHtml(t.labs)}${subs(s)}${quizHtml(t)}
      <nav class="pn">${prev(t) ? `<a href="#${prev(t).id}"><small>Previous layer</small>${esc(prev(t).short)}</a>` : `<a href="#"><small>Back to</small>All layers</a>`}${next(t) ? `<a class="nx" href="#${next(t).id}"><small>Next layer</small>${esc(next(t).short)}</a>` : `<a class="nx" href="#fallacies"><small>Next</small>Fallacies</a>`}</nav></main>`;
  }
  function refPage(r) {
    const s = G.find(x => x.title.startsWith(r.find)), [name, tag] = split(s.title.replace(", grouped", ": grouped").replace(", explained", ": explained").replace(" and why", ": and why"));
    const sources = r.id === "books" ? G.find(x => x.title.startsWith("Sources")) : null;
    return hero(r.art, r.hue, `<p class="kicker">Tools for thinking</p><h1>${esc(name)}</h1>${tag ? `<p class="sub-h">${esc(tag)}</p>` : ""}<p class="lede">${strip(s.intro.find(b => b.p)?.p || "")}</p>`) +
      `<main class="wrap" style="--h:${r.hue}">${labsHtml(r.labs)}<section class="sub">${blocks(s.intro.slice(1), s.title)}</section>${subs(s)}
      ${sources ? `<section class="sub"><h2>${esc(sources.title)}</h2>${blocks(sources.intro)}</section>` : ""}</main>`;
  }
  function experiments() {
    const all = [...TOP, ...REF].flatMap(t => t.labs.map(id => ({ id, t })));
    return hero("eye", 28, `<p class="kicker">All experiments</p><h1>Fool your own brain</h1><p class="lede">${all.length} illusions, classic studies and simulators. Each one shows a mechanism working, with a line on why it happens.</p>`) +
      `<main class="wrap"><div class="lab-index">${all.map(({ id, t }) => `<a href="#${t.id}" data-to="play" style="--h:${t.hue}"><span>${esc(t.short)}</span>${esc(LABS[id].title)}</a>`).join("")}</div></main>`;
  }

  /* ---------- mount ---------- */
  function route() {
    cleanups.forEach(f => { try { f && f(); } catch { } }); cleanups = [];
    const id = location.hash.slice(1), t = TOP.find(x => x.id === id), r = REF.find(x => x.id === id);
    view.innerHTML = t ? topic(t) : r ? refPage(r) : id === "experiments" ? experiments() : home();
    document.title = (t ? t.short + " · " : r ? r.short + " · " : "") + "Psychology explorer";
    document.querySelectorAll(".topnav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    view.querySelectorAll("canvas.art").forEach(c => cleanups.push(HeroArt.mount(c, c.dataset.art, +c.dataset.hue)));
    view.querySelectorAll(".lab").forEach(l => { try { cleanups.push(LABS[l.dataset.lab].run(l.querySelector(".lab-body"), state)); } catch (e) { l.querySelector(".lab-body").textContent = "This lab couldn't start."; console.error(e); } });
    const q = view.querySelector(".quiz"); if (q) runQuiz(q.querySelector(".quiz-body"), TOP.find(x => x.id === q.dataset.topic));
    let go = null; try { go = sessionStorage.getItem("psyx-to"); sessionStorage.removeItem("psyx-to"); } catch { }
    if (go && view.querySelector("#" + go)) view.querySelector("#" + go).scrollIntoView(); else scrollTo(0, 0);
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-to]"); if (!a) return;
    const same = a.getAttribute("href") === location.hash || (a.getAttribute("href") === "#" && !location.hash);
    if (same) { e.preventDefault(); view.querySelector("#" + a.dataset.to)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    else try { sessionStorage.setItem("psyx-to", a.dataset.to); } catch { }
  });
  addEventListener("hashchange", route);
  window.claude?.hot?.snapshot?.(() => ({ checker: state.checker }));
  route();
}
