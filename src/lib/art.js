/* Generative hero pictures.
   Each picture is a network of glowing nodes sampled inside a shape (a brain, a neuron,
   an eye, memory shards and so on), linked to near neighbours, with signals travelling
   along the links. Shapes are density functions on a unit square: d(x, y) from 0 to 1. */
  const TAU = Math.PI * 2;
  const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  const segDist = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  const ell = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;

  /* Precomputed pieces for shapes that need random structure. */
  const r0 = rnd(7);
  const dendrites = [];
  for (let i = 0; i < 9; i++) {
    let a = Math.PI * 0.55 + (i / 8) * Math.PI * 0.9 + (r0() - 0.5) * 0.2;
    let x = 0.36, y = 0.5;
    for (let s = 0; s < 4; s++) {
      const len = 0.06 + r0() * 0.05;
      const nx = x + Math.cos(a) * len, ny = y + Math.sin(a) * len * 1.4;
      dendrites.push([x, y, nx, ny, 0.012 - s * 0.002]);
      if (s === 1 && r0() > 0.4) {
        const b = a + (r0() - 0.5) * 1.4;
        dendrites.push([nx, ny, nx + Math.cos(b) * 0.07, ny + Math.sin(b) * 0.1, 0.007]);
      }
      x = nx; y = ny; a += (r0() - 0.5) * 0.7;
    }
  }
  const shards = [];
  for (let i = 0; i < 7; i++) {
    const cx = 0.2 + r0() * 0.6, cy = 0.2 + r0() * 0.6, r = 0.08 + r0() * 0.08, rot = r0() * TAU;
    shards.push([0, 1, 2].map(k => [cx + Math.cos(rot + k * TAU / 3 + r0() * 0.6) * r, cy + Math.sin(rot + k * TAU / 3 + r0() * 0.6) * r * 1.3]));
  }
  const inTri = (x, y, t) => {
    const s = (a, b, c) => (a[0] - c[0]) * (b[1] - c[1]) - (b[0] - c[0]) * (a[1] - c[1]);
    const p = [x, y], d1 = s(p, t[0], t[1]), d2 = s(p, t[1], t[2]), d3 = s(p, t[2], t[0]);
    return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
  };
  const winding = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    winding.push([0.12 + t * 0.76, 0.62 + Math.sin(t * TAU * 3) * 0.16 * (1 - Math.abs(t - 0.5))]);
  }

  const SHAPES = {
    brain(x, y) {
      const wob = 0.035 * Math.sin(x * 38) * Math.sin(y * 31);
      const cer = ell(x, y, 0.68, 0.7, 0.14, 0.09);
      const main = ell(x, y, 0.5, 0.45, 0.33 + wob, 0.27 + wob);
      const stem = segDist(x, y, 0.56, 0.62, 0.6, 0.88) < 0.035;
      if (main < 1) return 0.55 + 0.45 * Math.abs(Math.sin(x * 26 + y * 9));
      if (cer < 1) return 0.9;
      return stem ? 0.8 : 0;
    },
    neuron(x, y) {
      if (ell(x, y, 0.36, 0.5, 0.06, 0.085) < 1) return 1;
      for (const d of dendrites) if (segDist(x, y, d[0], d[1], d[2], d[3]) < d[4]) return 0.9;
      if (segDist(x, y, 0.42, 0.5, 0.86, 0.5 + Math.sin(x * 9) * 0.03) < 0.008) return 0.8;
      for (let k = 0; k < 5; k++) if (segDist(x, y, 0.86, 0.5, 0.95, 0.38 + k * 0.06) < 0.006) return 0.8;
      return 0;
    },
    eye(x, y) {
      const r = Math.hypot((x - 0.5) * 1.6, y - 0.5);
      const lid = Math.abs(y - 0.5) < 0.3 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x - 0.12) / 0.76)));
      if (r < 0.07) return 0;
      if (r < 0.2) return 1;
      if (lid) return 0.18;
      return 0;
    },
    shards(x, y) { for (const t of shards) if (inTri(x, y, t)) return 1; return 0; },
    maze(x, y) {
      if (Math.abs(y - 0.3) < 0.018 && x > 0.12 && x < 0.88) return 1;
      for (let i = 0; i < winding.length - 1; i++)
        if (segDist(x, y, ...winding[i], ...winding[i + 1]) < 0.016) return 0.9;
      return Math.hypot(x - 0.12, y - 0.46) < 0.05 || Math.hypot(x - 0.88, y - 0.46) < 0.05 ? 1 : 0;
    },
    ripples(x, y) { const r = Math.hypot((x - 0.5) * 1.5, y - 0.5); return r < 0.48 ? Math.max(0, Math.cos(r * 70)) ** 3 : 0; },
    mirror(x, y) {
      const hx = Math.abs(x - 0.5);
      const head = ell(hx, y, 0.16, 0.36, 0.1, 0.13) < 1;
      const body = ell(hx, y, 0.16, 0.72, 0.14, 0.18) < 1 && y < 0.85;
      if (!(head || body)) return Math.abs(x - 0.5) < 0.004 ? 1 : 0;
      return x < 0.5 ? 1 : 0.28;
    },
    crowd(x, y) {
      if (Math.hypot(x - 0.82, y - 0.42) < 0.035 || segDist(x, y, 0.82, 0.48, 0.82, 0.62) < 0.022) return 1;
      for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
        const cx = 0.12 + i * 0.1 + (j % 2) * 0.05, cy = 0.3 + j * 0.2;
        if (Math.hypot(x - cx, y - cy) < 0.025 || segDist(x, y, cx, cy + 0.04, cx, cy + 0.12) < 0.016) return 0.8;
      }
      return 0;
    },
    aurora(x, y) { const g = Math.exp(-(((x - 0.5) / 0.16) ** 2) / 2); const top = 0.85 - g * 0.62; return y > top && y < 0.86 ? 0.35 + 0.65 * g : 0; },
    scatter(x, y) {
      const w = (y - 0.08) * 0.5; if (y < 0.12 || y > 0.88) return 0;
      const inF = Math.abs(x - 0.5) < w;
      if (inF && x < 0.47 && y > 0.58) return 0.05;
      return inF ? 0.9 : 0;
    }
  };

  function build(kind, w, h, seed) {
    const r = rnd(seed), f = SHAPES[kind] || SHAPES.brain, pts = [];
    const want = Math.round(Math.min(520, Math.max(160, (w * h) / 1700)));
    const scale = Math.min(w / h, 1.35), cx = w > 900 ? w * 0.64 : w / 2;
    let tries = 0;
    while (pts.length < want && tries++ < want * 60) {
      const ux = r(), uy = r(), d = f(ux, uy);
      if (d > 0 && r() < d) {
        const px = cx + (ux - 0.5) * h * scale * 0.95, py = uy * h;
        pts.push({ x: px, y: py, bx: px, by: py, p: r() * TAU, s: 0.6 + r() * 1.6 });
      }
    }
    const edges = [];
    const lim = (h / 9) ** 2;
    pts.forEach((a, i) => {
      const near = [];
      pts.forEach((b, j) => { if (j > i) { const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2; if (d < lim) near.push([d, j]); } });
      near.sort((m, n) => m[0] - n[0]).slice(0, 3).forEach(([, j]) => edges.push([i, j]));
    });
    return { pts, edges };
  }

  function mount(canvas, kind, hue) {
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let net, w, h, dpr, raf, pulses = [], t0 = performance.now();
    const seed = [...kind].reduce((a, c) => a + c.charCodeAt(0), 11);
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      net = build(kind, w, h, seed);
      pulses = [];
      if (still) frame(performance.now());
    }
    function frame(now) {
      if (!net) return;
      if (!visible && !still) { raf = requestAnimationFrame(frame); return; }
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      const gx = w > 900 ? w * 0.64 : w / 2, g = ctx.createRadialGradient(gx, h * 0.5, 0, gx, h * 0.5, Math.max(w, h) * 0.6);
      g.addColorStop(0, `hsla(${hue},70%,45%,0.22)`); g.addColorStop(1, `hsla(${hue},70%,20%,0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (const p of net.pts) {
        p.x = p.bx + Math.sin(t * 0.6 + p.p) * 1.6;
        p.y = p.by + Math.cos(t * 0.5 + p.p * 1.3) * 1.6;
      }
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = `hsla(${hue},70%,70%,0.16)`;
      ctx.beginPath();
      for (const [i, j] of net.edges) { const a = net.pts[i], b = net.pts[j]; ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
      ctx.stroke();
      if (!still) {
        if (pulses.length < 26 && Math.random() < 0.5 && net.edges.length) pulses.push({ e: net.edges[(Math.random() * net.edges.length) | 0], k: 0, sp: 0.6 + Math.random() * 1.2, hops: 6 });
        pulses = pulses.filter(pl => {
          pl.k += pl.sp * 0.03;
          if (pl.k >= 1) {
            pl.hops--; pl.k = 0;
            const end = pl.e[1], next = net.edges.filter(e => e[0] === end || e[1] === end);
            if (!next.length || pl.hops <= 0) return false;
            const n = next[(Math.random() * next.length) | 0]; pl.e = n[0] === end ? n : [n[1], n[0]];
          }
          const a = net.pts[pl.e[0]], b = net.pts[pl.e[1]];
          const x = a.x + (b.x - a.x) * pl.k, y = a.y + (b.y - a.y) * pl.k;
          const gl = ctx.createRadialGradient(x, y, 0, x, y, 9);
          gl.addColorStop(0, `hsla(${(hue + 40) % 360},100%,80%,0.95)`); gl.addColorStop(1, `hsla(${hue},100%,60%,0)`);
          ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill();
          return true;
        });
      }
      for (const p of net.pts) {
        const tw = 0.55 + 0.45 * Math.sin(t * p.s + p.p);
        ctx.fillStyle = `hsla(${hue},80%,${68 + tw * 20}%,${0.45 + tw * 0.5})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.1 + tw * 1.3, 0, TAU); ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(frame);
    }
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
    const ro = new ResizeObserver(size); ro.observe(canvas);
    size();
    if (!still) raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }

  export { mount };
