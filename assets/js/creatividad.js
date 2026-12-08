/* =========================================================================
   Gular — sección "creatividad": collage de proyectos revelado.
   · Escritorio (puntero fino): spotlight que sigue al cursor.
   · Celular / touch: el scroll revela el collage vertical de abajo hacia arriba
     (texto primero, luego aparece el collage), según el formato del diseñador.
   No toca el resto del sitio. Las imágenes son los proyectos reales.
   ========================================================================= */
(function () {
  "use strict";
  const sec = document.getElementById("creatividad");
  if (!sec) return;

  const pin     = sec.querySelector(".cr__pin");
  const surface = sec.querySelector(".cr__surface");
  const colD    = sec.querySelector(".cr__collage--d");
  const colM    = sec.querySelector(".cr__collage--m");
  const reduce  = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mqMobile = window.matchMedia("(max-width: 860px), (hover: none)");

  const B = "assets/media/proyectos/";

  // --- Collage ESCRITORIO (horizontal, a sangre): proyectos por TODO el frame ---
  const D = [
    { src: B + "noormenaa/laptop.webp",             l: 50, t: 48, w: "122vw", z: 1, p: 0.5, blend: "normal",
      m: "radial-gradient(ellipse 52% 54% at 50% 50%, #000 0%, #000 44%, rgba(0,0,0,.52) 70%, rgba(0,0,0,.2) 88%, transparent 100%)" },
    { src: B + "triumph/triumph-01.webp",           l: 19, t: 23, w: "44vw",  z: 2, p: 1.0, blend: "screen",
      m: "radial-gradient(ellipse 58% 60% at 50% 50%, #000 0%, #000 28%, rgba(0,0,0,.5) 56%, rgba(0,0,0,.14) 80%, transparent 94%)" },
    { src: B + "yuze/app-wallet.webp",              l: 82, t: 25, w: "40vw",  z: 3, p: 0.9, blend: "normal",
      m: "radial-gradient(ellipse 56% 58% at 50% 50%, #000 0%, #000 26%, rgba(0,0,0,.5) 54%, rgba(0,0,0,.14) 80%, transparent 94%)" },
    { src: B + "triumph/triumph-engine-blend.webp", l: 15, t: 74, w: "38vw",  z: 2, p: 1.0, blend: "screen",
      m: "radial-gradient(ellipse 58% 58% at 50% 50%, #000 0%, #000 26%, rgba(0,0,0,.5) 54%, rgba(0,0,0,.14) 80%, transparent 94%)" },
    { src: B + "jolly/esc-2.jpg",                   l: 84, t: 73, w: "34vw",  z: 3, p: 0.9, blend: "normal",
      m: "radial-gradient(ellipse 56% 58% at 50% 50%, #000 0%, #000 24%, rgba(0,0,0,.48) 52%, rgba(0,0,0,.14) 78%, transparent 94%)" },
    { src: B + "jolly/hero.webp",                   l: 50, t: 88, w: "36vw",  z: 4, p: 0.7, blend: "normal",
      m: "radial-gradient(ellipse 54% 56% at 50% 50%, #000 0%, #000 24%, rgba(0,0,0,.48) 52%, rgba(0,0,0,.14) 78%, transparent 94%)" }
  ];

  // --- Collage CELULAR (vertical): laptop arriba · moto al medio · frasco abajo ---
  const M = [
    { src: B + "noormenaa/laptop.webp",             l: 50, t: 19, w: "155vw", z: 1, blend: "normal",
      m: "radial-gradient(ellipse 60% 56% at 50% 50%, #000 0%, #000 40%, rgba(0,0,0,.5) 68%, rgba(0,0,0,.16) 86%, transparent 100%)" },
    { src: B + "triumph/triumph-01.webp",           l: 50, t: 47, w: "150vw", z: 2, blend: "screen",
      m: "radial-gradient(ellipse 58% 58% at 50% 50%, #000 0%, #000 34%, rgba(0,0,0,.5) 64%, rgba(0,0,0,.14) 84%, transparent 100%)" },
    { src: B + "triumph/triumph-engine-blend.webp", l: 34, t: 66, w: "115vw", z: 2, blend: "screen",
      m: "radial-gradient(ellipse 58% 56% at 50% 50%, #000 0%, #000 30%, rgba(0,0,0,.48) 60%, rgba(0,0,0,.14) 82%, transparent 100%)" },
    { src: B + "jolly/hero.webp",                   l: 52, t: 86, w: "125vw", z: 4, blend: "normal",
      m: "radial-gradient(ellipse 58% 56% at 50% 50%, #000 0%, #000 32%, rgba(0,0,0,.5) 62%, rgba(0,0,0,.14) 84%, transparent 100%)" }
  ];

  function build(list, parent) {
    const frag = document.createDocumentFragment();
    list.forEach((c) => {
      const im = new Image();
      im.src = c.src; im.alt = ""; im.decoding = "async"; im.loading = "lazy";
      im.style.left = c.l + "%"; im.style.top = c.t + "%"; im.style.width = c.w;
      im.style.transform = "translate(-50%,-50%)";
      if (c.z != null) im.style.zIndex = c.z;
      im.style.webkitMaskImage = c.m; im.style.maskImage = c.m;
      if (c.blend && c.blend !== "normal") im.style.mixBlendMode = c.blend;
      frag.appendChild(im);
      c.el = im;
    });
    parent.appendChild(frag);
  }
  build(D, colD);
  build(M, colM);

  const setVar = (k, v) => sec.style.setProperty(k, v);

  // ---------- estado escritorio (spotlight) ----------
  let mx = 0, my = 0, W = 1, H = 1, bx = 0, by = 0, br = 0;
  let inside = false, snap = false, lastMove = 0, mrx = 600, mry = 460;

  function recalc() {
    const r = pin.getBoundingClientRect();
    W = r.width || window.innerWidth; H = r.height || window.innerHeight;
    mrx = Math.max(360, Math.min(W, H) * 0.72); mry = mrx * 0.78;
    if (!bx) { bx = W / 2; by = H / 2; }
  }
  function point(x, y) {
    const r = pin.getBoundingClientRect();
    mx = x - r.left; my = y - r.top;
    if (!inside) { inside = true; snap = true; }
    lastMove = performance.now();
  }
  pin.addEventListener("mousemove", (e) => point(e.clientX, e.clientY));
  pin.addEventListener("mouseleave", () => { inside = false; });

  // ---------- bucle ----------
  let mobile = mqMobile.matches;
  let running = false;

  function tick() {
    if (mobile) {
      const r = sec.getBoundingClientRect();
      const scrollable = r.height - window.innerHeight;
      let p = scrollable > 0 ? (-r.top) / scrollable : 0;
      p = p < 0 ? 0 : (p > 1 ? 1 : p);
      // texto: se mantiene legible al principio, luego sube y se desvanece
      const tp = Math.max(0, Math.min(1, (p - 0.18) / 0.45));
      setVar("--rev", p.toFixed(4));
      setVar("--tp", tp.toFixed(4));
    } else {
      const now = performance.now();
      const moving = inside && (now - lastMove < 150);
      const tr = moving ? 1 : 0;
      br += (tr - br) * (tr > br ? 0.16 : 0.06);     // abre rápido, cierra lento
      if (snap) { bx = mx; by = my; }
      bx += (mx - bx) * 0.32; by += (my - by) * 0.32;
      setVar("--x", bx + "px"); setVar("--y", by + "px");
      setVar("--rx", (br * mrx) + "px"); setVar("--ry", (br * mry) + "px");
      const dx = (mx / W - 0.5), dy = (my / H - 0.5);
      for (const c of D) {
        c.el.style.transform = "translate(-50%,-50%) translate(" + (-dx * c.p * 16) + "px," + (-dy * c.p * 16) + "px)";
      }
      snap = false;
    }
    if (running) requestAnimationFrame(tick);
  }

  function start() { if (!running && !reduce) { running = true; requestAnimationFrame(tick); } }
  function stop() { running = false; }

  // Estado estático (reduce-motion): composición fija, sin seguir cursor ni scroll.
  function staticState() {
    if (mobile) {
      setVar("--rev", "0.52"); setVar("--tp", "0");
    } else {
      setVar("--x", (W / 2) + "px"); setVar("--y", (H / 2) + "px");
      setVar("--rx", (mrx * 1.1) + "px"); setVar("--ry", (mry * 1.1) + "px");
    }
  }

  function onModeChange() {
    mobile = mqMobile.matches;
    br = 0; inside = false;
    setVar("--rx", "0px"); setVar("--ry", "0px");
    setVar("--rev", "0"); setVar("--tp", "0");
    recalc();
    if (reduce) staticState();
  }

  window.addEventListener("resize", recalc, { passive: true });
  if (mqMobile.addEventListener) mqMobile.addEventListener("change", onModeChange);
  else if (mqMobile.addListener) mqMobile.addListener(onModeChange);

  recalc();

  if (reduce) {
    staticState();
  } else {
    // El rAF solo corre cuando la sección está cerca del viewport.
    const io = new IntersectionObserver((ents) => {
      for (const e of ents) { if (e.isIntersecting) start(); else stop(); }
    }, { rootMargin: "20% 0px 20% 0px" });
    io.observe(sec);
  }
})();
