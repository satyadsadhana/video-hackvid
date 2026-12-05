// Shared GSAP helpers for the MOVA scenes. Loaded as a classic script in index.html <head>,
// before any scene mounts. Every helper only adds tweens at absolute times: no clocks.
(function () {
  const M = (window.MOVA = window.MOVA || {});

  // Per-word blur-in (words must be <span class="w">)
  M.words = (tl, sel, at, gap = 0.08) =>
    tl.fromTo(`${sel} .w`, { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.14, ease: "power4.out", stagger: gap }, at);
  M.wordsOut = (tl, sel, at) =>
    tl.to(`${sel} .w`, { opacity: 0, filter: "blur(8px)", duration: 0.16, ease: "power3.in", stagger: 0.025 }, at);
  M.blurIn = (tl, sel, at, d = 0.2) =>
    tl.fromTo(sel, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: d, ease: "power4.out" }, at);
  M.blurOut = (tl, sel, at, d = 0.18) =>
    tl.to(sel, { opacity: 0, filter: "blur(8px)", duration: d, ease: "power3.in" }, at);
  M.rise = (tl, sel, at, d = 0.6, dy = 30) =>
    tl.fromTo(sel, { opacity: 0, y: dy }, { opacity: 1, y: 0, duration: d, ease: "expo.out" }, at);
  M.pop = (tl, sel, at) =>
    tl.fromTo(sel, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, at);

  // Keeps a scene alive while the narration holds a card: the whole stage floats like a camera on
  // a gimbal (slow push plus a gentle wander between waypoints), and soft colour orbs drift behind
  // the content. Deterministic tweens on the scene's own timeline, so any frame can be seeked.
  // opts.orbs = false for scenes with a 3D room behind; opts.sway = 0 keeps the camera on one axis.
  M.alive = (tl, stageSel, dur, opts = {}) => {
    const stage = document.querySelector(stageSel);
    const push = opts.push ?? 0.06;
    const sway = opts.sway ?? 1;
    const s0 = opts.start ?? 1;
    tl.fromTo(stageSel, { scale: s0, transformOrigin: opts.origin || "50% 45%" }, { scale: s0 + push, duration: dur, ease: "none" }, 0);
    // waypoints (px) the camera wanders through, about one every 3.4 s
    const W = [[0, 0], [-22, -12], [16, -18], [-12, 10], [22, 6], [-18, -16], [10, 14], [-24, 2], [18, -10], [-8, 16], [20, -4], [-16, -14], [12, 8], [-20, 12], [16, -16], [0, 0]];
    const n = Math.max(2, Math.round(dur / 3.4)), seg = dur / n;
    tl.set(stageSel, { x: 0, y: 0 }, 0);
    for (let i = 1; i <= n; i++) {
      const w = i === n ? [0, 0] : W[i % W.length]; // ends centred, so the next scene can cut in cleanly
      tl.to(stageSel, { x: (opts.dx ?? 0) * (i / n) + w[0] * sway, y: (opts.dy ?? 0) * (i / n) + w[1] * sway, duration: seg, ease: "sine.inOut" }, (i - 1) * seg);
    }
    if (opts.orbs === false || !stage) return;
    const bg = document.createElement("div");
    bg.className = "mova-orbs";
    bg.setAttribute("data-layout-ignore", "");
    bg.innerHTML = "<i></i><i></i><i></i>";
    stage.insertBefore(bg, stage.firstChild);
    const orbs = bg.querySelectorAll("i");
    const paths = [[[260, 160], [-120, 220], [200, -60]], [[-300, 120], [-80, -180], [-260, -40]], [[200, -180], [-220, -120], [120, 60]]];
    orbs.forEach((o, i) => {
      const k = paths[i].length, d = dur / k;
      tl.set(o, { x: 0, y: 0, scale: 1 }, 0);
      paths[i].forEach((p, j) => tl.to(o, { x: p[0], y: p[1], scale: j % 2 ? 0.9 : 1.2, duration: d, ease: "sine.inOut" }, j * d));
    });
  };

  // Idle float for small things (icons, badges, cards): a gentle bob and tilt that loops for the
  // whole window. Uses the CSS individual `translate`/`rotate` properties through custom properties,
  // so it stacks on top of any GSAP transform tween on the same element without fighting it.
  M.bob = (tl, sel, from, to, opts = {}) => {
    const els = typeof sel === "string" ? document.querySelectorAll(sel) : sel.map ? sel.map((x) => document.querySelector(x)) : sel;
    const amp = opts.amp ?? 5, rot = opts.rot ?? 3, per = opts.period ?? 2.6;
    els.forEach((el, i) => {
      el.style.translate = "0 var(--mbY, 0px)";
      el.style.rotate = "var(--mbR, 0deg)";
      const ph = opts.sync ? 0 : ((i * 0.37) % 1) * per; // staggered phase, so neighbours never move in step (opts.sync: move as one)
      const start = from + ph * 0.5, reps = Math.max(1, Math.floor((to - start) / per));
      const sg = opts.sync || i % 2 ? 1 : -1;
      tl.fromTo(el, { "--mbY": `${-amp}px`, "--mbR": `${-rot * sg}deg` },
        { "--mbY": `${amp}px`, "--mbR": `${rot * sg}deg`, duration: per, ease: "sine.inOut", repeat: reps - 1, yoyo: true }, start);
      tl.to(el, { "--mbY": "0px", "--mbR": "0deg", duration: 0.4, ease: "sine.out" }, start + reps * per);
    });
  };

  // Breathing emphasis on one element (CSS `scale` property: stacks on GSAP transforms)
  M.breathe = (tl, sel, from, to, opts = {}) => {
    const els = typeof sel === "string" ? document.querySelectorAll(sel) : sel;
    const amt = opts.amt ?? 0.035, per = opts.period ?? 1.3;
    els.forEach((el) => {
      el.style.scale = "var(--mbS, 1)";
      const reps = Math.max(1, Math.floor((to - from) / per));
      tl.fromTo(el, { "--mbS": 1 }, { "--mbS": 1 + amt, duration: per, ease: "sine.inOut", repeat: reps - 1, yoyo: true }, from);
      tl.to(el, { "--mbS": 1, duration: 0.3 }, from + reps * per);
    });
  };

  // Packets that travel along an SVG path again and again (data flowing through a diagram).
  // pathSel is an SVG <path>; the dots are added to its <svg>. opts.count dots, opts.period s per lap.
  M.flow = (tl, pathSel, from, to, opts = {}) => {
    const path = document.querySelector(pathSel);
    if (!path) return;
    const svg = path.ownerSVGElement, L = path.getTotalLength();
    const count = opts.count ?? 2, per = opts.period ?? 2.2;
    for (let c = 0; c < count; c++) {
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("r", opts.r ?? 9);
      dot.setAttribute("fill", opts.color ?? "#FFBA38");
      dot.setAttribute("stroke", "#fff");
      dot.setAttribute("stroke-width", opts.sw ?? 3);
      dot.setAttribute("opacity", 0);
      svg.appendChild(dot);
      const S = { u: 0 };
      const place = () => { const q = path.getPointAtLength(L * (S.u % 1)); dot.setAttribute("cx", q.x); dot.setAttribute("cy", q.y);
        const f = S.u % 1; dot.setAttribute("opacity", S.u < 0 ? 0 : Math.min(1, f / 0.08, (1 - f) / 0.08)); };
      const laps = (to - from) / per;
      tl.fromTo(S, { u: -c / count }, { u: laps - c / count, duration: to - from, ease: "none", onUpdate: place }, from);
      tl.set(dot, { attr: { opacity: 0 } }, to);
    }
  };

  // Chapter line: appears, holds 1.2 s, leaves
  M.chapter = (tl, sel, at) => {
    tl.fromTo(sel, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: "expo.out" }, at);
    tl.to(sel, { opacity: 0, duration: 0.25, ease: "power3.in" }, at + 1.6);
  };

  // Cursor travel + press. Positions are scene pixels of the cursor tip.
  M.cursorTo = (tl, sel, x, y, at, d = 0.7) =>
    tl.to(sel, { x, y, duration: d, ease: "power2.inOut" }, at);
  M.cursorSet = (tl, sel, x, y, at) => tl.set(sel, { x, y }, at);
  M.click = (tl, sel, at) => {
    tl.to(`${sel} .cur-ptr`, { scale: 0.82, duration: 0.08, ease: "power2.out" }, at);
    tl.to(`${sel} .cur-ptr`, { scale: 1, duration: 0.18, ease: "power2.out" }, at + 0.1);
  };

  // Screen helpers. A device holds .scr (the screen, scaled image) inside .vp (viewport, overflow hidden).
  // focus(): zoom the screen so image point (px,py) sits at the viewport centre, clamped to the edges.
  M.focus = (tl, scrSel, dev, px, py, z, at, d = 0.8) => {
    const s = dev.s, W = dev.w, H = dev.h;
    let x = W / 2 - px * s * z, y = H / 2 - py * s * z;
    x = Math.min(0, Math.max(W - W * z, x));
    y = Math.min(0, Math.max(H - H * z, y));
    return tl.to(scrSel, { x, y, scale: z, duration: d, ease: "power2.inOut" }, at);
  };
  M.unfocus = (tl, scrSel, at, d = 0.7) => tl.to(scrSel, { x: 0, y: 0, scale: 1, duration: d, ease: "power2.inOut" }, at);

  // Swap the screen image: new one lands slightly large and settles (click becomes the next screen)
  M.swap = (tl, fromSel, toSel, at) => {
    tl.set(toSel, { opacity: 0 }, 0);
    tl.to(fromSel, { opacity: 0, duration: 0.12, ease: "power2.in" }, at);
    tl.fromTo(toSel, { opacity: 0, scale: 1.035 }, { opacity: 1, scale: 1, duration: 0.45, ease: "expo.out" }, at + 0.06);
  };

  // A soft highlight ring around an image region (image pixels), inside .scr
  M.ring = (tl, sel, at, hold = 1.6) => {
    tl.fromTo(sel, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.35, ease: "expo.out" }, at);
    tl.to(sel, { opacity: 0, duration: 0.25 }, at + hold);
  };

  // 3D scene boilerplate: register buildReady and a proxy tween that drives draw(t)
  M.three = (tl, key, dur) => {
    window.__hf = window.__hf || {};
    window.__hf.buildReady = window.__hf.buildReady || {};
    window.__movaT = window.__movaT || {};
    window.__movaDone = window.__movaDone || {};
    window.__hf.buildReady[key] = new Promise((res) => (window.__movaDone[key] = res));
    const S = { t: 0 };
    tl.to(S, {
      t: dur, duration: dur, ease: "none",
      onUpdate() {
        window.__movaT[key] = S.t;
        window.__movaR && window.__movaR[key] && window.__movaR[key](S.t);
      },
    }, 0);
  };

  // Number counter (text) driven by a tween
  M.count = (tl, sel, from, to, at, d, fmt = (v) => Math.round(v)) => {
    const o = { v: from };
    tl.to(o, { v: to, duration: d, ease: "power1.inOut", onUpdate() { const el = document.querySelector(sel); if (el) el.textContent = fmt(o.v); } }, at);
  };
  M.id = (v) => v.toFixed(2).replace(".", ",");
})();
