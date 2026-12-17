/* =========================================================================
   Intro / ceremonia de Gular — RECREADA POR CÓDIGO sobre el HERO REAL.
   El canvas (sobre el hero) dibuja la ceremonia: partículas de polvo que se
   compactan en el lugar formando "gularagency" (blanco sobre negro), un hold, y
   la INVERSIÓN: el canvas se BORRA con un gradiente diagonal suave (abajo-izq →
   arriba-der), revelando el HERO REAL que está detrás — su propio fondo molecular
   y su wordmark negro. Como lo revelado ES el hero, el ensamble es exacto y el
   wordmark cambia de color (blanco→negro) sobre el borde difuso, como el video.
   El wordmark del canvas se alinea al wordmark real del hero (misma posición y
   tamaño). Silenciosa, scroll bloqueado, una sola vez por sesión. Con
   reduce-motion o en visitas repetidas, entra directo (sin intro).
   ========================================================================= */

const root = document.documentElement;
const intro = document.getElementById("intro");
const canvas = document.getElementById("introCanvas");
const heroTitle = document.querySelector(".hero__title");
const ctx = canvas ? canvas.getContext("2d") : null;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Tiempos (ms) — calcados a los del video del diseñador. */
const T = { formStart: 100, formEnd: 1150, holdEnd: 2080, invStart: 2080, invEnd: 2720 };

const clamp01 = t => t < 0 ? 0 : (t > 1 ? 1 : t);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const smooth = x => x * x * (3 - 2 * x);

let W = 0, H = 0, DPR = 1, fontPx = 100, layout = null, particles = [], dotSprites = [];
let startT = 0, rafId = 0, done = false, revealing = false, ready = false;

let seen = false;
try { seen = sessionStorage.getItem("gular-intro") === "1"; } catch {}

/* ---------- Medición del wordmark REAL del hero ---------- */
function heroWordRect() {
  if (!heroTitle || !heroTitle.firstChild) return null;
  const agency = heroTitle.querySelector(".agency");
  if (!agency) return null;
  try {
    const rng = document.createRange();
    rng.setStart(heroTitle.firstChild, 0);
    rng.setEndAfter(agency);
    const r = rng.getBoundingClientRect();
    if (!r.width) return null;
    return { left: r.left, top: r.top, width: r.width, height: r.height,
             cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
  } catch (e) { return null; }
}

function setLS(c, px) { try { c.letterSpacing = (-0.03 * px) + "px"; } catch (e) {} }
function wordWidth(c, px) {
  setLS(c, px);
  c.font = `400 ${px}px "Sahlia", serif`; const g = c.measureText("gular").width;
  c.font = `italic 400 ${px}px "Satoshi", sans-serif`; const a = c.measureText("agency").width;
  return { total: g + a, wG: g };
}

/* Calcula tamaño y posición para que el wordmark del canvas caiga EXACTO sobre el
   del hero real (centro de tinta en el centro del hero, mismo ancho). */
function computeLayout() {
  const r = heroWordRect();
  if (!r) return false;
  const BASE = 200;
  const wb = wordWidth(ctx, BASE);
  fontPx = BASE * (r.width / wb.total);
  const m = wordWidth(ctx, fontPx);

  // Medir el centro de tinta real del wordmark a este tamaño (offscreen).
  const pad = Math.ceil(fontPx * 1.4);
  const ocw = Math.ceil(r.width + pad * 2), och = Math.ceil(fontPx * 2.2 + pad * 2);
  const oc = document.createElement("canvas"); oc.width = ocw; oc.height = och;
  const o = oc.getContext("2d");
  o.textBaseline = "alphabetic"; o.textAlign = "left"; o.fillStyle = "#fff";
  const bx = pad, by = och * 0.5;
  setLS(o, fontPx);
  o.font = `400 ${fontPx}px "Sahlia", serif`; o.fillText("gular", bx, by);
  o.font = `italic 400 ${fontPx}px "Satoshi", sans-serif`; o.fillText("agency", bx + m.wG, by);
  const data = o.getImageData(0, 0, ocw, och).data;
  let minX = ocw, minY = och, maxX = 0, maxY = 0;
  for (let y = 0; y < och; y++) {
    for (let x = 0; x < ocw; x++) {
      if (data[(y * ocw + x) * 4 + 3] > 40) {
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX) return false;
  const inkCx = (minX + maxX) / 2, inkCy = (minY + maxY) / 2;
  const x0 = bx + (r.cx - inkCx);
  const yb = by + (r.cy - inkCy);
  layout = { fontPx, x0, yb, agX0: x0 + m.wG, cx: r.cx, cy: r.cy, total: m.total };
  return true;
}

function drawWordmark(c) {
  setLS(c, layout.fontPx);
  c.textBaseline = "alphabetic"; c.textAlign = "left"; c.fillStyle = "#ffffff";
  c.font = `400 ${layout.fontPx}px "Sahlia", serif`;
  c.fillText("gular", layout.x0, layout.yb);
  c.font = `italic 400 ${layout.fontPx}px "Satoshi", sans-serif`;
  c.fillText("agency", layout.agX0, layout.yb);
}

/* ---------- Muestreo del wordmark para las partículas ---------- */
function sampleParticles() {
  const off = document.createElement("canvas");
  off.width = Math.ceil(W); off.height = Math.ceil(H);
  const o = off.getContext("2d");
  o.fillStyle = "#000"; o.fillRect(0, 0, off.width, off.height);
  drawWordmark(o);
  const img = o.getImageData(0, 0, off.width, off.height).data;
  const stride = Math.max(4, Math.round(fontPx / 30));
  particles = [];
  const baseSz = W * 0.0085;
  for (let y = 0; y < off.height; y += stride) {
    for (let x = 0; x < off.width; x += stride) {
      if (img[(y * off.width + x) * 4] > 120) {
        const tx = x + (Math.random() - 0.5) * stride * 0.9;
        const ty = y + (Math.random() - 0.5) * stride * 0.9;
        // origen: nube dispersa alrededor del destino → la palabra se ve a tamaño
        // y posición correctos desde el principio y se va compactando (en el lugar).
        const ox = tx + (Math.random() - 0.5) * W * 0.30;
        const oy = ty + (Math.random() - 0.5) * H * 0.17;
        const sz = baseSz * (0.6 + Math.random() * 1.0);
        const br = 0.55 + Math.random() * 0.45;
        const variant = (Math.random() * dotSprites.length) | 0;
        const nx = clamp01((x - (layout.cx - layout.total / 2)) / layout.total);
        const d = (1 - nx) * 0.12 + Math.random() * 0.10;
        particles.push({ tx, ty, ox, oy, sz, br, variant, d, seed: Math.random() * 6.28 });
      }
    }
  }
}

/* sprites: motas IRREGULARES y orgánicas (como el polvo del video) */
function buildDotSprite() {
  dotSprites = [];
  const N = 14;
  for (let k = 0; k < N; k++) {
    const cnv = document.createElement("canvas"); cnv.width = cnv.height = 64;
    const g = cnv.getContext("2d");
    g.clearRect(0, 0, 64, 64);
    g.filter = "blur(3.5px)";
    g.fillStyle = "#ffffff";
    const pts = 7 + ((Math.random() * 5) | 0);
    const cx = 32, cy = 32, baseR = 19, rot = Math.random() * 6.28;
    const rs = [];
    for (let i = 0; i < pts; i++) rs.push(baseR * (0.40 + Math.random() * 0.80));
    g.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = (i % pts) / pts * 6.2832 + rot;
      const r = rs[i % pts];
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath(); g.fill();
    g.filter = "none";
    dotSprites.push(cnv);
  }
}

function resize() {
  W = window.innerWidth; H = window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  if (!dotSprites.length) buildDotSprite();
  if (computeLayout()) { sampleParticles(); ready = true; }
}

/* ---------- Render de un instante t (ms) ---------- */
function renderAtTime(t) {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);

  if (t < T.invStart) {
    // FORMACIÓN + HOLD: canvas negro opaco (tapa el hero) + partículas/wordmark blanco.
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    const dust = t - T.formStart;
    const fp = clamp01(dust / (T.formEnd - T.formStart));
    if (fp >= 1) { drawWordmark(ctx); return; }
    const appearA = smooth(clamp01(dust / 340));
    const ap = clamp01((fp - 0.28) / 0.45);
    const solidA = smooth(clamp01((fp - 0.70) / 0.30));
    if (solidA > 0) { ctx.globalAlpha = solidA; drawWordmark(ctx); ctx.globalAlpha = 1; }
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const pr = easeOut(clamp01((ap - p.d) / (1 - p.d)));
      const turb = (1 - pr) * fontPx * 0.03;
      const x = p.ox + (p.tx - p.ox) * pr + Math.sin(p.seed + pr * 6.0) * turb;
      const y = p.oy + (p.ty - p.oy) * pr + Math.cos(p.seed * 1.7 + pr * 5.0) * turb * 0.6;
      const d = p.sz * (1 - pr * 0.2);
      ctx.globalAlpha = appearA * p.br * clamp01(0.42 + pr * 0.62) * (1 - solidA * 0.4);
      ctx.drawImage(dotSprites[p.variant], x - d / 2, y - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
  } else {
    // INVERSIÓN: negro + wordmark blanco, y BORRAMOS en diagonal para revelar el hero.
    if (!revealing) { revealing = true; intro.classList.add("is-bgclear"); heroIn(); }
    const ip = clamp01((t - T.invStart) / (T.invEnd - T.invStart));
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    drawWordmark(ctx);
    // gradiente DIAGONAL SUAVE y ANCHO (abajo-izq → arriba-der); destination-out
    // borra (vuelve transparente) donde ya está revelado → se ve el hero real.
    ctx.globalCompositeOperation = "destination-out";
    const Ax = -0.12 * W, Ay = 1.12 * H, Bx = 1.12 * W, By = -0.12 * H;
    const FE = 0.33;
    const f = -FE + ip * (1 + 2 * FE);
    let s0 = clamp01(f - FE), s1 = clamp01(f + FE); if (s1 <= s0) s1 = Math.min(1, s0 + 0.001);
    const g = ctx.createLinearGradient(Ax, Ay, Bx, By);
    g.addColorStop(s0, "rgba(0,0,0,1)"); g.addColorStop(s1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    if (ip >= 1) { finish(); }
  }
}

/* ---------- Loop ---------- */
function frame(now) {
  if (done) return;
  if (!startT) startT = now;
  const t = now - startT;
  if (ready) renderAtTime(Math.min(t, T.invEnd));
  if (!done) rafId = requestAnimationFrame(frame);
}

/* ---------- Fin / salida ---------- */
function heroIn() {
  try { window.__gularHeroIn = performance.now(); window.dispatchEvent(new Event("gular:heroin")); } catch (e) {}
}
function finish() {
  if (done) return;
  done = true;
  cancelAnimationFrame(rafId);
  root.classList.add("intro-done");
  document.body.classList.remove("intro-lock");
  heroIn();
  if (!intro) return;
  intro.classList.add("is-bgclear", "is-leaving");
  setTimeout(() => { if (intro) intro.remove(); }, 380);
}

/* ---------- Arranque ---------- */
function begin() {
  if (done) return;
  resize();
  if (!ready) { finish(); return; } // si no se pudo medir el hero, entrar directo
  document.body.classList.add("intro-lock");
  window.scrollTo(0, 0);
  window.addEventListener("resize", () => { if (!done) resize(); }, { passive: true });
  rafId = requestAnimationFrame(frame);
}

if (!intro || !canvas || !ctx || reduce || seen) {
  // Sin intro: entrar directo al hero.
  root.classList.add("intro-done");
  if (intro) intro.remove();
} else {
  try { sessionStorage.setItem("gular-intro", "1"); } catch {}
  // Esperar a que carguen las fuentes de marca para medir/dibujar bien el wordmark.
  let launched = false;
  const go = () => { if (!launched) { launched = true; begin(); } };
  try {
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('400 100px "Sahlia"').catch(() => {}),
        document.fonts.load('italic 400 100px "Satoshi"').catch(() => {})
      ]).then(go);
    }
  } catch (e) {}
  setTimeout(go, 500); // respaldo
}
