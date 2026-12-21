/* Interactive labs: illusions, classic experiments and simulators.
   Each lab has a title, a line on the mechanism, and run(el) which draws it into el.
   run may return a cleanup function, called when the page changes. */
  const $ = (el, s) => el.querySelector(s);
  const $$ = (el, s) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const tables = find => {
    const s = GUIDE.find(x => x.title.startsWith(find));
    if (!s) return [];
    return s.subs.flatMap(sub => sub.blocks.filter(b => b.table).map(b => ({ sub: sub.title, ...b.table })));
  };

  /* Regularised incomplete beta, for t-test p-values (Numerical Recipes). */
  function betacf(a, b, x) {
    let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
    d = 1 / (Math.abs(d) < 1e-30 ? 1e-30 : d); let h = d;
    for (let m = 1; m <= 200; m++) {
      const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; d = 1 / (Math.abs(d) < 1e-30 ? 1e-30 : d); c = 1 + aa / c; c = Math.abs(c) < 1e-30 ? 1e-30 : c; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; d = 1 / (Math.abs(d) < 1e-30 ? 1e-30 : d); c = 1 + aa / c; c = Math.abs(c) < 1e-30 ? 1e-30 : c;
      const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-7) break;
    }
    return h;
  }
  function lgamma(z) {
    const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    let x = z, y = z, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015;
    for (const c of g) s += c / ++y; return -t + Math.log(2.5066282746310005 * s / x);
  }
  function ibeta(a, b, x) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  }
  function tTest(g1, g2) {
    const m = a => a.reduce((s, v) => s + v, 0) / a.length;
    const v = (a, mu) => a.reduce((s, x) => s + (x - mu) ** 2, 0) / (a.length - 1);
    const m1 = m(g1), m2 = m(g2), n1 = g1.length, n2 = g2.length;
    const sp = ((n1 - 1) * v(g1, m1) + (n2 - 1) * v(g2, m2)) / (n1 + n2 - 2);
    const t = (m1 - m2) / Math.sqrt(sp * (1 / n1 + 1 / n2)), df = n1 + n2 - 2;
    return ibeta(df / 2, 0.5, df / (df + t * t));
  }

  let GUIDE = [];
  export const setGuide = g => { GUIDE = g || []; };

  const LABS = {};

  /* ---------- Biology ---------- */
  LABS.hebb = {
    title: "Fire together, wire together",
    line: "Tap two neurons within a second of each other, or use the button. Each pairing strengthens their link. Once it is strong, firing one neuron alone sets off the other: an association has been learned.",
    run(el) {
      const N = 8, pos = Array.from({ length: N }, (_, i) => [200 + 140 * Math.cos(i / N * 6.283 - 1.57), 160 + 120 * Math.sin(i / N * 6.283 - 1.57)]);
      const W = {}, key = (a, b) => a < b ? a + "-" + b : b + "-" + a, last = Array(N).fill(-9e9);
      el.innerHTML = `<svg viewBox="0 0 400 320" class="lab-svg" role="img" aria-label="Network of eight neurons"></svg>
        <div class="row"><button class="btn" data-a>Pair neurons 1 and 2</button><button class="btn ghost" data-r>Reset</button></div>
        <p class="out" aria-live="polite">Link 1 and 2 strength: 0%</p>`;
      const svg = $(el, "svg"), out = $(el, ".out");
      function draw(flash = []) {
        let s = "";
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
          const w = W[key(i, j)] || 0; if (!w) continue;
          s += `<line x1="${pos[i][0]}" y1="${pos[i][1]}" x2="${pos[j][0]}" y2="${pos[j][1]}" stroke="var(--acc)" stroke-opacity="${0.25 + w * 0.7}" stroke-width="${1 + w * 9}" stroke-linecap="round"/>`;
        }
        pos.forEach(([x, y], i) => {
          s += `<g class="nrn${flash.includes(i) ? " on" : ""}" data-i="${i}" tabindex="0" role="button" aria-label="Fire neuron ${i + 1}">
            <circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y + 5}" text-anchor="middle">${i + 1}</text></g>`;
        });
        svg.innerHTML = s;
        out.textContent = `Link 1 and 2 strength: ${Math.round((W[key(0, 1)] || 0) * 100)}%` + ((W[key(0, 1)] || 0) >= 0.6 ? ". Strong enough: fire neuron 1 alone and watch 2 follow." : "");
      }
      function fire(i, chain = true) {
        const now = performance.now(), lit = [i];
        last.forEach((t, j) => { if (j !== i && now - t < 1000) W[key(i, j)] = Math.min(1, (W[key(i, j)] || 0) + 0.2); });
        last[i] = now;
        if (chain) for (let j = 0; j < N; j++) if (j !== i && (W[key(i, j)] || 0) >= 0.6) { lit.push(j); last[j] = now; }
        draw(lit); setTimeout(() => draw(), 450);
      }
      svg.addEventListener("click", e => { const g = e.target.closest(".nrn"); if (g) fire(+g.dataset.i); });
      svg.addEventListener("keydown", e => { const g = e.target.closest(".nrn"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); fire(+g.dataset.i); } });
      $(el, "[data-a]").onclick = () => { last[1] = performance.now(); fire(0, false); };
      $(el, "[data-r]").onclick = () => { for (const k in W) delete W[k]; last.fill(-9e9); draw(); };
      draw();
    }
  };

  /* ---------- Perception ---------- */
  LABS.mullerlyer = {
    title: "Müller-Lyer: make the lines equal",
    line: "Drag the slider until the lower shaft looks as long as the upper one, then check. Inward and outward fins change how long the same line looks; one account is that the brain reads them as depth cues, like the near and far corners of a room.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 200" class="lab-svg" role="img" aria-label="Two lines with arrow fins"></svg>
        <label class="slider">Lower line length<input type="range" id="ml-len" min="120" max="280" value="160"></label>
        <div class="row"><button class="btn" data-c>Check</button><label class="tog"><input type="checkbox" id="ml-fins"> Hide the fins</label></div>
        <p class="out" aria-live="polite"></p>`;
      const svg = $(el, "svg"), len = $(el, "#ml-len"), fins = $(el, "#ml-fins"), out = $(el, ".out"), REF = 200;
      const shaft = (y, L, dir) => {
        const x1 = 200 - L / 2, x2 = 200 + L / 2, f = 22 * dir, show = !fins.checked;
        return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>` + (show ? `<path d="M${x1 + f} ${y - 18}L${x1} ${y}L${x1 + f} ${y + 18}M${x2 - f} ${y - 18}L${x2} ${y}L${x2 - f} ${y + 18}"/>` : "");
      };
      const draw = () => { svg.innerHTML = `<g class="ink">${shaft(60, REF, 1)}${shaft(145, +len.value, -1)}</g>`; };
      len.oninput = () => { out.textContent = ""; draw(); }; fins.onchange = draw;
      $(el, "[data-c]").onclick = () => {
        const d = Math.round((+len.value - REF) / REF * 100);
        out.textContent = d === 0 ? "Spot on. Most people set it shorter or longer." : `You set the lower line ${Math.abs(d)}% ${d < 0 ? "shorter" : "longer"} than the upper one. Tick “Hide the fins” to see it.`;
      };
      draw();
    }
  };

  LABS.cafewall = {
    title: "Café wall: parallel lines that tilt",
    line: "Every grey line here is perfectly horizontal. Shift the rows and the lines seem to slope. Edge-detecting cells near the mortar respond to the light and dark tiles in a way that adds up to a false tilt.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 240" class="lab-svg" role="img" aria-label="Café wall pattern"></svg>
        <label class="slider">Row shift<input type="range" id="cw-shift" min="0" max="50" value="25"></label>
        <label class="tog"><input type="checkbox" id="cw-guide"> Show straight guides</label>`;
      const svg = $(el, "svg"), sh = $(el, "#cw-shift"), gd = $(el, "#cw-guide"), T = 40, R = 8;
      const draw = () => {
        let s = `<rect width="400" height="240" fill="#fff"/>`;
        const off = [0, 1, 2, 1].map(k => k * +sh.value / 50 * T / 2);
        for (let r = 0; r < R; r++) for (let c = -1; c < 11; c++)
          if (c % 2 === 0) s += `<rect x="${c * T + off[r % 4]}" y="${r * 30}" width="${T}" height="28" fill="#111"/>`;
        for (let r = 0; r <= R; r++) s += `<rect x="0" y="${r * 30 - 2}" width="400" height="2" fill="#888"/>`;
        if (gd.checked) for (let r = 1; r < R; r++) s += `<line x1="0" x2="400" y1="${r * 30 - 1}" y2="${r * 30 - 1}" stroke="#e33" stroke-width="1"/>`;
        svg.innerHTML = s;
      };
      sh.oninput = draw; gd.onchange = draw; draw();
    }
  };

  LABS.contrast = {
    title: "Same grey, different worlds",
    line: "The two small squares are exactly the same grey. Your brain judges lightness relative to the surroundings, because in the real world that usually tells you about the surface rather than the lighting.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 200" class="lab-svg" role="img" aria-label="Two grey squares on a gradient">
        <defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#111"/><stop offset="1" stop-color="#eee"/></linearGradient></defs>
        <rect class="bg" width="400" height="200" fill="url(#cg)"/>
        <rect x="70" y="70" width="60" height="60" fill="#808080"/><rect x="270" y="70" width="60" height="60" fill="#808080"/></svg>
        <label class="tog"><input type="checkbox" id="ct-bg"> Remove the background</label>`;
      $(el, "#ct-bg").onchange = e => { $(el, ".bg").setAttribute("fill", e.target.checked ? "#b9b9b9" : "url(#cg)"); };
    }
  };

  LABS.kanizsa = {
    title: "Kanizsa: a triangle that isn't there",
    line: "Three cut-out discs, and you see a bright white triangle on top with edges that do not exist. The brain infers the most likely cause of the gaps: an object covering the discs. Rotate the discs and the triangle vanishes.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 300" class="lab-svg" role="img" aria-label="Kanizsa triangle"></svg>
        <label class="tog"><input type="checkbox" id="kz-rot"> Rotate the discs</label>`;
      const svg = $(el, "svg"), rot = $(el, "#kz-rot");
      const P = [[200, 50], [80, 250], [320, 250]];
      const draw = () => {
        let s = "";
        P.forEach(([x, y], i) => {
          const o = P.filter((_, j) => j !== i), a1 = Math.atan2(o[0][1] - y, o[0][0] - x), a2 = Math.atan2(o[1][1] - y, o[1][0] - x);
          const sh = rot.checked ? 2.1 : 0, r = 42;
          s += `<path class="disc" d="M${x} ${y}L${x + r * Math.cos(a1 + sh)} ${y + r * Math.sin(a1 + sh)}A${r} ${r} 0 1 ${(a2 - a1 + 6.283) % 6.283 < 3.14 ? 0 : 1} ${x + r * Math.cos(a2 + sh)} ${y + r * Math.sin(a2 + sh)}Z"/>`;
        });
        svg.innerHTML = s;
      };
      rot.onchange = draw; draw();
    }
  };

  LABS.necker = {
    title: "Necker cube: one drawing, two cubes",
    line: "The drawing is the same, but your experience flips between two cubes, because the input fits both interpretations equally well. Stare and wait, or tap the button to give your brain a hint.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 260" class="lab-svg" role="img" aria-label="Necker cube"></svg>
        <div class="row"><button class="btn" data-h>Hint: front face is upper left</button><button class="btn ghost" data-o>No hint</button></div>`;
      const svg = $(el, "svg");
      const A = [130, 60], B = [210, 120], s = 110;
      const sq = ([x, y]) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
      const a = sq(A), b = sq(B);
      const draw = hint => {
        const face = hint === 1 ? a : hint === 2 ? b : null;
        svg.innerHTML = (face ? `<polygon points="${face.map(p => p.join(",")).join(" ")}" fill="var(--acc)" fill-opacity=".25"/>` : "") +
          `<g class="ink">` + [a, b].map(q => `<polygon points="${q.map(p => p.join(",")).join(" ")}" fill="none"/>`).join("") +
          a.map((p, i) => `<line x1="${p[0]}" y1="${p[1]}" x2="${b[i][0]}" y2="${b[i][1]}"/>`).join("") + `</g>`;
      };
      let h = 0;
      $(el, "[data-h]").onclick = e => { h = h === 1 ? 2 : 1; e.target.textContent = h === 1 ? "Hint: front face is lower right" : "Hint: front face is upper left"; draw(h); };
      $(el, "[data-o]").onclick = () => { h = 0; draw(0); };
      draw(0);
    }
  };

  LABS.grid = {
    title: "Scintillating grid: dots that flicker",
    line: "Every dot is white. Black dots appear wherever you are not looking directly, and vanish when you look at them. Peripheral vision handles contrast differently from the centre of your gaze.",
    run(el) {
      let s = `<rect width="400" height="300" fill="#000"/>`;
      for (let i = 0; i < 9; i++) { s += `<rect x="${i * 46 + 6}" y="0" width="7" height="300" fill="#777"/><rect y="${i * 34 + 2}" x="0" width="400" height="6" fill="#777"/>`; }
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) s += `<circle cx="${i * 46 + 9.5}" cy="${j * 34 + 5}" r="4.6" fill="#fff"/>`;
      el.innerHTML = `<svg viewBox="0 0 400 300" class="lab-svg" role="img" aria-label="Scintillating grid">${s}</svg>`;
    }
  };

  /* ---------- Memory ---------- */
  LABS.drm = {
    title: "Build a false memory in 60 seconds",
    line: "You'll see 12 words, one at a time. Then you'll decide which words were on the list. This is the Deese-Roediger-McDermott task, a well-replicated way to make memory fill gaps from meaning.",
    run(el) {
      const list = ["bed", "rest", "awake", "tired", "dream", "wake", "snooze", "blanket", "doze", "slumber", "snore", "nap"];
      const test = shuffle(["bed", "sleep", "chair", "dream", "music", "tired", "snore", "window"]);
      const studied = new Set(list); let timer;
      const start = () => {
        let i = 0;
        el.innerHTML = `<div class="flash" aria-live="polite"></div><p class="out">Read each word. Don't write anything down.</p>`;
        const f = $(el, ".flash");
        const step = () => {
          if (i < list.length) { f.textContent = list[i++]; timer = setTimeout(step, 1300); }
          else { f.textContent = "…"; timer = setTimeout(quiz, 900); }
        };
        step();
      };
      const quiz = () => {
        el.innerHTML = `<p>Which of these words were on the list?</p><div class="chips">${test.map(w => `<button class="chip" aria-pressed="false" data-w="${w}">${w}</button>`).join("")}</div>
          <div class="row"><button class="btn" data-d>Done</button></div><div class="out" aria-live="polite"></div>`;
        $$(el, ".chip").forEach(c => c.onclick = () => c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true"));
        $(el, "[data-d]").onclick = () => {
          const picked = $$(el, ".chip").filter(c => c.getAttribute("aria-pressed") === "true").map(c => c.dataset.w);
          $$(el, ".chip").forEach(c => c.classList.add(studied.has(c.dataset.w) ? "was" : "wasnt"));
          const lure = picked.includes("sleep");
          $(el, ".out").innerHTML = (lure ? `<b>You remembered “sleep”. It was never shown.</b> ` : `<b>“Sleep” was never on the list</b>, and you didn't fall for it. Many people do: in classic studies, people recognised the missing theme word about as often as words that were really shown. `) +
            `Every word on the list was linked to sleep, so your brain stored the gist and later rebuilt the list from it. Green words were shown; others weren't. <button class="btn ghost" data-again>Try again</button>`;
          $(el, "[data-again]").onclick = intro;
        };
      };
      const intro = () => { el.innerHTML = `<div class="row"><button class="btn" data-s>Start the word list</button></div>`; $(el, "[data-s]").onclick = start; };
      intro();
      return () => clearTimeout(timer);
    }
  };

  LABS.forgetting = {
    title: "Beat the forgetting curve",
    line: "Pick the days you review something. Each review makes the memory decay more slowly, so spaced reviews keep far more by day 30 than one long session. This is an illustrative model of the spacing effect, not real data.",
    run(el) {
      const days = [1, 2, 3, 5, 7, 10, 14, 21];
      el.innerHTML = `<svg viewBox="0 0 400 200" class="lab-svg chart" role="img" aria-label="Retention over 30 days"></svg>
        <p class="small">Review on day:</p><div class="chips">${days.map(d => `<button class="chip" aria-pressed="false" data-d="${d}">${d}</button>`).join("")}</div>
        <p class="out" aria-live="polite"></p>`;
      const svg = $(el, "svg"), out = $(el, ".out");
      const draw = () => {
        const rev = $$(el, ".chip").filter(c => c.getAttribute("aria-pressed") === "true").map(c => +c.dataset.d);
        let S = 1.6, lastR = 0, pts = [];
        for (let t = 0; t <= 30; t += 0.25) {
          if (rev.includes(t)) { lastR = t; S *= 2.4; }
          pts.push([t, Math.exp(-(t - lastR) / S)]);
        }
        const X = t => 30 + t / 30 * 360, Y = r => 175 - r * 160;
        svg.innerHTML = `<g class="axis"><line x1="30" y1="175" x2="392" y2="175"/><line x1="30" y1="15" x2="30" y2="175"/>
          <text x="30" y="192">day 0</text><text x="392" y="192" text-anchor="end">day 30</text><text x="34" y="12">100% remembered</text></g>
          <path d="${pts.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("")}" fill="none" stroke="var(--acc)" stroke-width="3"/>
          ${rev.map(d => `<circle cx="${X(d)}" cy="${Y(1)}" r="4" fill="var(--acc)"/>`).join("")}`;
        out.textContent = `Kept at day 30: about ${Math.round(pts[pts.length - 1][1] * 100)}% in this model, with ${rev.length} review${rev.length === 1 ? "" : "s"}.`;
      };
      $$(el, ".chip").forEach(c => c.onclick = () => { c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true"); draw(); });
      draw();
    }
  };

  /* ---------- Thinking ---------- */
  LABS.crt = {
    title: "Three questions that trip up fast thinking",
    line: "Answer quickly, then check. Each question has an intuitive answer that pops into mind and is wrong. Getting it right means noticing the first answer and checking it, which is the core of the fast and slow thinking model.",
    run(el) {
      const Q = [
        { q: "A bat and a ball cost ₹110 in total. The bat costs ₹100 more than the ball. How much does the ball cost, in rupees?", a: 5, lure: 10, why: "If the ball were 10, the bat would be 110 and the total 120. Ball 5, bat 105." },
        { q: "If 5 machines take 5 minutes to make 5 widgets, how many minutes would 100 machines take to make 100 widgets?", a: 5, lure: 100, why: "Each machine makes one widget in 5 minutes, however many machines there are." },
        { q: "A patch of lily pads doubles in size every day. It covers the lake in 48 days. On which day did it cover half the lake?", a: 47, lure: 24, why: "It doubles each day, so it was half the size the day before it was full." }
      ];
      el.innerHTML = Q.map((x, i) => `<div class="crt"><p>${esc(x.q)}</p><div class="row"><input type="number" inputmode="decimal" id="crt-${i}" aria-label="Your answer"><button class="btn" data-i="${i}">Check</button></div><p class="out" aria-live="polite"></p></div>`).join("");
      $$(el, "[data-i]").forEach(b => b.onclick = () => {
        const x = Q[b.dataset.i], v = +$(el, "#crt-" + b.dataset.i).value, o = b.closest(".crt").querySelector(".out");
        o.innerHTML = v === x.a ? `<b>Right.</b> ${esc(x.why)}` : v === x.lure ? `<b>That's the intuitive answer, and most people give it.</b> ${esc(x.why)}` : `<b>Not quite.</b> ${esc(x.why)}`;
      });
    }
  };

  LABS.anchor = {
    title: "Spin for an anchor",
    line: "Spin to get a random number, then make an estimate. In Tversky and Kahneman's 1974 study, people who saw 10 on a wheel gave a median estimate of 25% for the share of African countries in the UN; people who saw 65 gave 45%. The random number pulled the answer.",
    run(el) {
      el.innerHTML = `<div class="row"><button class="btn" data-s>Spin the wheel</button><span class="big" aria-live="polite">?</span></div>
        <div class="anchor-q" hidden><p>Is the number of countries in Africa higher or lower than <b class="an"></b>? Now type your best estimate.</p>
        <div class="row"><input type="number" id="an-est" aria-label="Your estimate"><button class="btn" data-c>Reveal</button></div></div><p class="out" aria-live="polite"></p>`;
      let n;
      $(el, "[data-s]").onclick = () => {
        n = Math.random() < 0.5 ? 12 : 85; $(el, ".big").textContent = n; $(el, ".an").textContent = n; $(el, ".anchor-q").hidden = false; $(el, ".out").textContent = "";
      };
      $(el, "[data-c]").onclick = () => {
        const v = +$(el, "#an-est").value; if (!v) return;
        $(el, ".out").innerHTML = `Africa has 54 countries recognised by the United Nations. Your anchor was ${n} and your guess was ${v}. One person can't show the effect, but across a room, people who spin a high number guess higher. Knowing the number is random doesn't switch it off.`;
      };
    }
  };

  /* ---------- Emotion ---------- */
  LABS.dopamine = {
    title: "Reward prediction error simulator",
    line: "A cue is followed by a reward with some probability. The model learns how much reward to expect; the bars show the prediction error, like dopamine bursts (above the line) and dips (below). Reliable rewards stop surprising the system. Unpredictable ones keep it firing.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 200" class="lab-svg chart" role="img" aria-label="Prediction errors over trials"></svg>
        <label class="slider">Chance of reward: <b class="pv">100%</b><input type="range" id="da-p" min="0" max="100" step="10" value="100"></label>
        <div class="row"><button class="btn" data-1>One trial</button><button class="btn" data-20>20 trials</button><button class="btn ghost" data-r>Reset</button></div>
        <p class="out" aria-live="polite"></p>`;
      const svg = $(el, "svg"), out = $(el, ".out"), p = $(el, "#da-p");
      let V = 0, hist = [];
      const draw = () => {
        const n = Math.max(30, hist.length), bw = 360 / n;
        svg.innerHTML = `<line x1="20" x2="392" y1="100" y2="100" class="axisl"/><text x="22" y="16" class="lbl">burst</text><text x="22" y="194" class="lbl">dip</text>` +
          hist.map((d, i) => `<rect x="${24 + i * bw}" y="${d >= 0 ? 100 - d * 80 : 100}" width="${Math.max(1, bw - 1.5)}" height="${Math.abs(d) * 80}" fill="${d >= 0 ? "var(--acc)" : "var(--ink2)"}"/>`).join("") +
          `<text x="390" y="16" text-anchor="end" class="lbl">expected reward ${(V * 100).toFixed(0)}%</text>`;
        const last = hist.slice(-10), avg = last.length ? last.reduce((s, d) => s + Math.abs(d), 0) / last.length : 0;
        out.textContent = hist.length ? `Average surprise over the last 10 trials: ${(avg * 100).toFixed(0)}%. ${avg < 0.08 ? "The reward is fully predicted, so the system goes quiet." : "Still surprising, so the system keeps learning and wanting."}` : "";
      };
      const trial = () => { const r = Math.random() * 100 < +p.value ? 1 : 0, d = r - V; V += 0.25 * d; hist.push(d); if (hist.length > 60) hist.shift(); };
      p.oninput = () => { $(el, ".pv").textContent = p.value + "%"; };
      $(el, "[data-1]").onclick = () => { trial(); draw(); };
      $(el, "[data-20]").onclick = () => { for (let i = 0; i < 20; i++) trial(); draw(); };
      $(el, "[data-r]").onclick = () => { V = 0; hist = []; draw(); };
      draw();
    }
  };

  /* ---------- Self ---------- */
  LABS.barnum = {
    title: "Your personal profile",
    line: "Answer two questions and get a profile written just for you, then rate how well it fits.",
    run(el) {
      const intro = () => {
        el.innerHTML = `<div class="grid2"><label>Your birth month<select id="bn-m">${["January","February","March","April","May","June","July","August","September","October","November","December"].map(m => `<option>${m}</option>`).join("")}</select></label>
          <label>A colour you like<select id="bn-c"><option>Blue</option><option>Green</option><option>Red</option><option>Black</option><option>Yellow</option><option>Purple</option></select></label></div>
          <div class="row"><button class="btn" data-g>Read my profile</button></div>`;
        $(el, "[data-g]").onclick = show;
      };
      const show = () => {
        el.innerHTML = `<blockquote class="profile">You have a great need for other people to like and admire you, yet you tend to be critical of yourself. You have a lot of unused potential that you haven't turned to your advantage. At times you are extraverted and sociable, while at other times you are introverted and reserved. You pride yourself on being an independent thinker and don't accept others' statements without proof. Some of your hopes are rather unrealistic.</blockquote>
          <p>How accurate is this, from 0 (not at all) to 5 (perfectly)?</p><div class="chips">${[0, 1, 2, 3, 4, 5].map(n => `<button class="chip" data-r="${n}">${n}</button>`).join("")}</div><div class="out" aria-live="polite"></div>`;
        $$(el, "[data-r]").forEach(b => b.onclick = () => {
          $(el, ".out").innerHTML = `<b>You rated it ${b.dataset.r}. Everyone gets exactly this text</b>, whatever they answer. In 1949, Bertram Forer gave students one generic profile built from statements like these, and they rated it 4.3 out of 5 for accuracy. Vague, flattering statements feel personal because you search your memory for examples that fit. This is the Barnum effect, and it is why personality quizzes and horoscopes feel accurate whatever they say. <button class="btn ghost" data-again>Start again</button>`;
          $(el, "[data-again]").onclick = intro;
        });
      };
      intro();
    }
  };

  /* ---------- Social ---------- */
  LABS.asch = {
    title: "The Asch line test, with a group",
    line: "Pick the line that matches the one on the left. Six other people answer first. On some trials they all agree on the wrong line. Will you go along?",
    run(el) {
      const T = 10, crit = new Set([1, 2, 4, 5, 7, 8]);
      let i = 0, conf = 0, critSeen = 0, timer, ally = false;
      const names = ["Asha", "Ben", "Chen", "Dev", "Ema", "Femi"];
      const setup = () => {
        el.innerHTML = `<label class="tog"><input type="checkbox" id="as-ally"> Give me one ally who always answers correctly</label><div class="row"><button class="btn" data-s>Start ${T} trials</button></div>`;
        $(el, "[data-s]").onclick = () => { ally = $(el, "#as-ally").checked; i = 0; conf = 0; critSeen = 0; trial(); };
      };
      const trial = () => {
        if (i >= T) return end();
        const std = 60 + Math.round(Math.random() * 60), right = (Math.random() * 3) | 0;
        const lens = [0, 1, 2].map(k => k === right ? std : std + (k < right ? -1 : 1) * (22 + Math.round(Math.random() * 14)) * (Math.random() < 0.5 ? 1 : -1));
        const wrong = [0, 1, 2].find(k => k !== right);
        const isCrit = crit.has(i), groupAns = isCrit ? wrong : right;
        const L = "ABC";
        el.innerHTML = `<p class="small">Trial ${i + 1} of ${T}</p>
          <svg viewBox="0 0 400 180" class="lab-svg" role="img" aria-label="Standard line and three comparison lines"><g class="ink">
          <line x1="50" x2="50" y1="${160 - std}" y2="160" stroke-width="6"/><text x="50" y="178" text-anchor="middle">Standard</text>
          ${lens.map((l, k) => `<line x1="${190 + k * 80}" x2="${190 + k * 80}" y1="${160 - l}" y2="160" stroke-width="6"/><text x="${190 + k * 80}" y="178" text-anchor="middle">${L[k]}</text>`).join("")}</g></svg>
          <div class="group">${names.map(n => `<span class="person" data-n="${n}">${n}: …</span>`).join("")}</div>
          <div class="row ans" hidden>${[0, 1, 2].map(k => `<button class="btn" data-k="${k}">${L[k]}</button>`).join("")}</div>`;
        let j = 0;
        const say = () => {
          if (j < names.length) {
            const a = ally && j === 3 ? right : groupAns;
            $$(el, ".person")[j].textContent = `${names[j]}: ${L[a]}`; j++; timer = setTimeout(say, 380);
          } else $(el, ".ans").hidden = false;
        };
        say();
        $$(el, "[data-k]").forEach(b => b.onclick = () => { if (isCrit) { critSeen++; if (+b.dataset.k === groupAns) conf++; } i++; trial(); });
      };
      const end = () => {
        el.innerHTML = `<p class="big">You went with the wrong majority on ${conf} of ${critSeen} pressure trials.</p>
          <p>In Asch's studies, about a third of answers on these trials conformed, and about 75% of people conformed at least once. Having just one ally cut conformity sharply. A screen of names is weaker pressure than real people in a room, so most people conform less here${ally ? ", and you had an ally" : ""}.</p>
          <div class="row"><button class="btn ghost" data-a>Run it again</button></div>`;
        $(el, "[data-a]").onclick = setup;
      };
      setup();
      return () => clearTimeout(timer);
    }
  };

  /* ---------- Personality ---------- */
  LABS.mbti = {
    title: "Why types flip and dimensions don't",
    line: "Set someone's true extraversion score. Each retest adds the small measurement noise every questionnaire has. A dimension barely moves, but anyone near the middle keeps flipping between “I” and “E”.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 190" class="lab-svg chart" role="img" aria-label="Bell curve of extraversion scores"></svg>
        <label class="slider">True extraversion score: <b class="sv">55</b><input type="range" id="mb-s" min="5" max="95" value="55"></label>
        <div class="row"><button class="btn" data-r>Retest 20 times</button></div><p class="out" aria-live="polite"></p>`;
      const svg = $(el, "svg"), s = $(el, "#mb-s"), out = $(el, ".out");
      let dots = [];
      const X = v => 20 + v / 100 * 360;
      const draw = () => {
        let d = "";
        for (let v = 0; v <= 100; v += 1) { const y = 160 - Math.exp(-(((v - 50) / 15) ** 2) / 2) * 130; d += (v ? "L" : "M") + X(v) + " " + y.toFixed(1); }
        svg.innerHTML = `<path d="${d}L${X(100)} 160L${X(0)} 160Z" fill="var(--acc)" fill-opacity=".18" stroke="var(--acc)"/>
          <line x1="${X(50)}" x2="${X(50)}" y1="15" y2="165" stroke="var(--ink)" stroke-dasharray="4 4"/>
          <text x="${X(25)}" y="182" text-anchor="middle" class="lbl">labelled “I”</text><text x="${X(75)}" y="182" text-anchor="middle" class="lbl">labelled “E”</text>
          ${dots.map((v, k) => `<circle cx="${X(v)}" cy="${30 + (k % 10) * 9}" r="4" fill="${v < 50 ? "var(--ink2)" : "var(--acc)"}"/>`).join("")}
          <line x1="${X(+s.value)}" x2="${X(+s.value)}" y1="20" y2="160" stroke="var(--acc)" stroke-width="3"/>`;
      };
      s.oninput = () => { $(el, ".sv").textContent = s.value; dots = []; out.textContent = ""; draw(); };
      $(el, "[data-r]").onclick = () => {
        dots = Array.from({ length: 20 }, () => Math.max(0, Math.min(100, +s.value + gauss() * 7)));
        const e = dots.filter(v => v >= 50).length, spread = Math.max(...dots) - Math.min(...dots);
        out.textContent = `Labelled “E” ${e} times and “I” ${20 - e} times. The score itself stayed within a ${spread.toFixed(0)}-point band.`;
        draw();
      };
      draw();
    }
  };

  /* ---------- Methods ---------- */
  LABS.phack = {
    title: "p-hacking simulator: find an effect that isn't there",
    line: "Each run simulates 1,000 studies comparing two groups where there is no real difference at all. With honest analysis about 5% come out “significant” by chance. Turn on the flexible choices and watch that number grow.",
    run(el) {
      el.innerHTML = `<label class="slider">People per group: <b class="nv">20</b><input type="range" id="ph-n" min="10" max="100" step="10" value="20"></label>
        <div class="toggles">
        <label class="tog"><input type="checkbox" id="ph-m"> Measure 3 outcomes, report whichever works</label>
        <label class="tog"><input type="checkbox" id="ph-s"> If not significant, add 10 more people and test again</label>
        <label class="tog"><input type="checkbox" id="ph-o"> If not significant, drop “outliers” and test again</label></div>
        <div class="row"><button class="btn" data-r>Run 1,000 studies</button></div>
        <div class="meter"><div class="fill"></div><span class="mark" style="left:5%"></span></div>
        <p class="big" aria-live="polite"></p><p class="out"></p>`;
      const n = $(el, "#ph-n");
      n.oninput = () => { $(el, ".nv").textContent = n.value; };
      $(el, "[data-r]").onclick = () => {
        const N = +n.value, m = $(el, "#ph-m").checked, st = $(el, "#ph-s").checked, ol = $(el, "#ph-o").checked;
        let hits = 0;
        const draw = k => Array.from({ length: k }, gauss);
        for (let s = 0; s < 1000; s++) {
          let ok = false;
          for (let k = 0; k < (m ? 3 : 1) && !ok; k++) {
            let a = draw(N), b = draw(N);
            if (tTest(a, b) < 0.05) { ok = true; break; }
            if (ol) {
              const trim = g => { const mu = g.reduce((x, y) => x + y, 0) / g.length, sd = Math.sqrt(g.reduce((x, y) => x + (y - mu) ** 2, 0) / g.length); return g.filter(v => Math.abs(v - mu) < 1.5 * sd); };
              if (tTest(trim(a), trim(b)) < 0.05) { ok = true; break; }
            }
            if (st) { a = a.concat(draw(10)); b = b.concat(draw(10)); if (tTest(a, b) < 0.05) { ok = true; break; } }
          }
          if (ok) hits++;
        }
        const pct = hits / 10;
        $(el, ".fill").style.width = Math.min(100, pct * 2) + "%";
        $(el, ".big").textContent = `${pct.toFixed(1)}% “significant”`;
        $(el, ".out").textContent = `None of these effects exist. ${pct < 7 ? "Honest analysis keeps false positives near 5%." : `That is about ${(pct / 5).toFixed(1)} times the 5% you'd expect, from choices that each look reasonable on their own.`} Preregistration fixes these choices before the data arrive. (The bar's marker is at 5%; the bar is scaled so 50% fills it.)`;
      };
    }
  };

  /* ---------- Biases ---------- */
  LABS.ebbinghaus = {
    title: "Ebbinghaus: the same circle, two sizes",
    line: "Adjust the right orange circle until it looks the same size as the left one. The surrounding circles set a frame of comparison, and size is judged relative to it.",
    run(el) {
      el.innerHTML = `<svg viewBox="0 0 400 220" class="lab-svg" role="img" aria-label="Ebbinghaus illusion"></svg>
        <label class="slider">Right circle size<input type="range" id="eb-r" min="12" max="40" value="20"></label>
        <div class="row"><button class="btn" data-c>Check</button></div><p class="out" aria-live="polite"></p>`;
      const svg = $(el, "svg"), r = $(el, "#eb-r"), out = $(el, ".out"), REF = 24;
      const ring = (cx, cy, rr, n, d) => Array.from({ length: n }, (_, k) => `<circle cx="${cx + d * Math.cos(k / n * 6.283)}" cy="${cy + d * Math.sin(k / n * 6.283)}" r="${rr}" fill="var(--ink2)" fill-opacity=".55"/>`).join("");
      const draw = () => {
        svg.innerHTML = ring(105, 110, 34, 6, 74) + `<circle cx="105" cy="110" r="${REF}" fill="#f08a24"/>` + ring(295, 110, 9, 8, 46 + (+r.value - 20) * 0.6) + `<circle cx="295" cy="110" r="${r.value}" fill="#f08a24"/>`;
      };
      r.oninput = () => { out.textContent = ""; draw(); };
      $(el, "[data-c]").onclick = () => { const d = Math.round((+r.value - REF) / REF * 100); out.textContent = d === 0 ? "Exactly equal." : `Your right circle is ${Math.abs(d)}% ${d < 0 ? "smaller" : "larger"} than the left one.`; };
      draw();
    }
  };

  LABS.gambler = {
    title: "Is tails “due”?",
    line: "Flip a fair coin. After a run of heads, guess the next flip. Then simulate 100,000 flips to see how often heads follows three heads in a row.",
    run(el) {
      let seq = [];
      el.innerHTML = `<div class="coins" aria-live="polite"></div><div class="row"><button class="btn" data-f>Flip</button><button class="btn ghost" data-s>Simulate 100,000 flips</button></div><p class="out" aria-live="polite"></p>`;
      const draw = () => { $(el, ".coins").innerHTML = seq.slice(-16).map(c => `<span class="coin ${c ? "h" : "t"}">${c ? "H" : "T"}</span>`).join(""); };
      $(el, "[data-f]").onclick = () => {
        seq.push(Math.random() < 0.5 ? 1 : 0); draw();
        let run = 0; for (let k = seq.length - 1; k >= 0 && seq[k] === seq[seq.length - 1]; k--) run++;
        $(el, ".out").textContent = run >= 3 ? `${run} ${seq[seq.length - 1] ? "heads" : "tails"} in a row. Does the other side feel due? The coin has no memory: it is still 50/50.` : "";
      };
      $(el, "[data-s]").onclick = () => {
        let after = 0, heads = 0, r = 0;
        for (let k = 0; k < 100000; k++) { const c = Math.random() < 0.5; if (r >= 3) { after++; if (c) heads++; } r = c ? r + 1 : 0; }
        $(el, ".out").textContent = `After three heads in a row (${after.toLocaleString()} times), the next flip was heads ${(heads / after * 100).toFixed(1)}% of the time. Short runs look “unbalanced” far more often than intuition expects.`;
      };
    }
  };

  /* ---------- Reference games ---------- */
  LABS.fallacyGame = {
    title: "Spot the fallacy",
    line: "Read the example and name the fallacy. The examples come from the tables on this page.",
    run(el) {
      const rows = tables("Logical fallacies").flatMap(t => t.rows.map(r => ({ name: strip(r[0]), what: strip(r[1]), ex: strip(r[2]) })));
      let score = 0, n = 0;
      const next = () => {
        const it = rows[(Math.random() * rows.length) | 0];
        const opts = shuffle([it, ...shuffle(rows.filter(r => r !== it)).slice(0, 3)]);
        el.innerHTML = `<p class="small">Score ${score} of ${n}</p><blockquote>${esc(it.ex)}</blockquote><div class="opts">${opts.map(o => `<button class="opt" data-n="${esc(o.name)}">${esc(o.name)}</button>`).join("")}</div><p class="out" aria-live="polite"></p>`;
        $$(el, ".opt").forEach(b => b.onclick = () => {
          if (el.dataset.done) return; el.dataset.done = 1; n++;
          const ok = b.dataset.n === it.name; if (ok) score++;
          $$(el, ".opt").forEach(x => x.classList.add(x.dataset.n === it.name ? "right" : x === b ? "wrong" : "dim"));
          $(el, ".out").innerHTML = `<b>${ok ? "Right" : "It's " + esc(it.name)}.</b> ${esc(it.what)} <button class="btn ghost" data-x>Next</button>`;
          $(el, "[data-x]").onclick = () => { delete el.dataset.done; next(); };
        });
      };
      next();
    }
  };

  LABS.mythGame = {
    title: "Myth or supported?",
    line: "Some of these claims are pop myths; others are findings that have held up well. Decide, then see what the evidence says.",
    run(el) {
      const myths = tables("Pop psychology").flatMap(t => t.rows.map(r => ({ c: strip(r[0]), e: strip(r[1]), s: strip(r[2]), myth: true })));
      const good = [];
      GUIDE.slice(1, 10).forEach(sec => sec.subs.forEach(sub => sub.blocks.forEach(b => {
        if (!b.table) return; const h = b.table.head.map(strip);
        b.table.rows.forEach(r => {
          if (h[0] === "Claim" && strip(r[1]).startsWith("Strong")) good.push({ c: strip(r[0]), e: strip(r[2]), s: "Strong" });
          if (h[0].startsWith("Study") && h[2] === "Status" && strip(r[2]) === "Strong") good.push({ c: strip(r[1]), e: strip(r[0]), s: "Strong" });
        });
      })));
      const deck = shuffle([...myths, ...shuffle(good).slice(0, myths.length)]);
      let k = 0, score = 0;
      const next = () => {
        if (k >= deck.length) { el.innerHTML = `<p class="big">You scored ${score} of ${deck.length}.</p><div class="row"><button class="btn ghost" data-a>Shuffle again</button></div>`; $(el, "[data-a]").onclick = () => { k = 0; score = 0; deck.sort(() => Math.random() - 0.5); next(); }; return; }
        const it = deck[k];
        el.innerHTML = `<p class="small">Card ${k + 1} of ${deck.length} · score ${score}</p><blockquote>${esc(it.c)}</blockquote>
          <div class="row"><button class="btn" data-v="1">Myth or overstated</button><button class="btn" data-v="0">Supported</button></div><p class="out" aria-live="polite"></p>`;
        $$(el, "[data-v]").forEach(b => b.onclick = () => {
          if (el.dataset.done) return; el.dataset.done = 1;
          const ok = (b.dataset.v === "1") === !!it.myth; if (ok) score++;
          $(el, ".out").innerHTML = `<b>${ok ? "Right" : "Not quite"}: ${esc(it.s)}.</b> ${esc(it.e)} <button class="btn ghost" data-x>Next</button>`;
          $(el, "[data-x]").onclick = () => { delete el.dataset.done; k++; next(); };
        });
      };
      next();
    }
  };

  LABS.checker = {
    title: "Run a claim through the checklist",
    line: "Paste a headline or claim, then answer the ten questions. The meter shows how much the claim has earned your trust so far.",
    run(el, state) {
      const sec = GUIDE.find(s => s.title.startsWith("How to evaluate"));
      const qs = sec ? sec.intro.filter(b => b.ul).flatMap(b => b.ul) : [];
      const st = state.checker || (state.checker = { claim: "", a: {} });
      el.innerHTML = `<label>The claim<textarea id="ck-claim" rows="2" placeholder="For example: Posing like a superhero for two minutes makes you more confident"></textarea></label>
        <ol class="checks">${qs.map((q, i) => { const [h, ...rest] = strip(q).split("? "); return `<li><p><b>${esc(h)}?</b> ${esc(rest.join("? "))}</p><div class="seg" role="group" aria-label="Answer">${["Passes", "Unsure", "Fails"].map(v => `<button data-q="${i}" data-v="${v}" aria-pressed="${st.a[i] === v}">${v}</button>`).join("")}</div></li>`; }).join("")}</ol>
        <div class="meter"><div class="fill"></div></div><p class="big" aria-live="polite"></p><div class="row"><button class="btn ghost" data-r>Clear</button></div>`;
      const ta = $(el, "#ck-claim"); ta.value = st.claim; ta.oninput = () => { st.claim = ta.value; };
      const score = () => {
        const v = Object.values(st.a), p = v.filter(x => x === "Passes").length, f = v.filter(x => x === "Fails").length;
        $(el, ".fill").style.width = (p / Math.max(1, qs.length) * 100) + "%";
        $(el, ".big").textContent = !v.length ? "" : f >= 3 ? `Fails ${f} questions: probably a simplification or a myth.` : p >= 7 ? `Passes ${p} of ${qs.length}: worth taking seriously.` : `Passes ${p}, fails ${f}, unsure on ${v.length - p - f}. Keep checking.`;
      };
      $$(el, ".seg button").forEach(b => b.onclick = () => {
        st.a[b.dataset.q] = b.dataset.v;
        $$(el, `[data-q="${b.dataset.q}"]`).forEach(x => x.setAttribute("aria-pressed", x === b));
        score();
      });
      $(el, "[data-r]").onclick = () => { st.claim = ""; st.a = {}; LABS.checker.run(el, state); };
      score();
    }
  };

  export { LABS };
