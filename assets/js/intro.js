/* =========================================================================
   Intro / ceremonia de Gular — video de marca + REVELACIÓN CON ONDAS.
   El video forma el wordmark "gularagency" (blanco sobre negro). Posicionamos el
   video en runtime para que SU wordmark caiga EXACTO sobre el del hero real (misma
   posición y tamaño, en cualquier pantalla). Cuando el wordmark ya está formado
   (FREEZE_AT), CONGELAMOS el video y "corremos" el fondo negro con un borde de
   ONDAS orgánicas (máscara SVG con turbulencia), igual que el video del diseñador,
   descubriendo el HERO REAL que está detrás. Las letras del wordmark cambian de
   color sobre ese borde ondulado (claras sobre el negro, oscuras sobre el hero).
   Dirección: computadora → de izquierda a derecha; celular → de arriba hacia abajo.
   Silenciosa, scroll bloqueado, una sola vez por sesión. Con reduce-motion o en
   visitas repetidas, entra directo (sin intro).
   ========================================================================= */

const root = document.documentElement;
const intro = document.getElementById("intro");
const video = document.getElementById("introVideo");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Segundo del video en que CONGELAMOS (wordmark ya formado, blanco sobre negro,
   ANTES de que el video haga su propia inversión). Desde ahí hacemos la revelación
   de ondas sobre el hero real. */
const FREEZE_AT = 1.9;
const REVEAL_MS = 2400;   // duración del barrido de ondas
const FROM = -0.15, TO = 1.2, FEATHER = 0.10;

/* Geometría del wordmark DENTRO del frame del video (asset 1920×1080). */
const V_ASPECT = 1920 / 1080;
const V_WORD_CX = 0.497, V_WORD_CY = 0.285, V_WORD_W = 0.946;

const heroTitle = document.querySelector(".hero__title");

/* Elementos de la máscara de ondas (ver index.html). */
const mask = document.getElementById("revMask");
const grad = document.getElementById("revGrad");
const rect = document.getElementById("revRect");
const s1 = document.getElementById("revS1");
const s2 = document.getElementById("revS2");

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
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width };
  } catch (e) { return null; }
}

function setVideoBase() {
  if (!video) return;
  const VW = window.innerWidth;
  video.style.position = "absolute";
  video.style.left = "0"; video.style.top = "0";
  video.style.width = VW + "px";
  video.style.height = (VW / V_ASPECT) + "px";
  video.style.objectFit = "fill";
  video.style.transformOrigin = "0 0";
}

function alignVideo() {
  if (!video) return;
  const h = heroWordRect();
  if (!h) return;
  const VW = window.innerWidth;
  const baseH = VW / V_ASPECT;
  const s = h.w / (V_WORD_W * VW);
  const tx = h.cx - V_WORD_CX * VW * s;
  const ty = h.cy - V_WORD_CY * baseH * s;
  video.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + s + ")";
}

/* ---- Máscara de ondas: tamaño, dirección y barrido ---- */
function isVertical() { return window.innerHeight > window.innerWidth; } // celular (retrato)

function setupMask() {
  if (!mask) return;
  const w = window.innerWidth, h = window.innerHeight;
  mask.setAttribute("width", w); mask.setAttribute("height", h);
  rect.setAttribute("x", -0.4 * w); rect.setAttribute("y", -0.4 * h);
  rect.setAttribute("width", 1.8 * w); rect.setAttribute("height", 1.8 * h);
  if (isVertical()) { // de arriba hacia abajo
    grad.setAttribute("x1", 0); grad.setAttribute("y1", 0);
    grad.setAttribute("x2", 0); grad.setAttribute("y2", h);
  } else {            // de izquierda a derecha
    grad.setAttribute("x1", 0); grad.setAttribute("y1", 0);
    grad.setAttribute("x2", w); grad.setAttribute("y2", 0);
  }
}
/* p en [0..1]: negro antes del borde (ya revelado), blanco después (todavía cubierto). */
function setP(p) {
  if (!s1) return;
  s1.setAttribute("offset", Math.max(0, p - FEATHER));
  s2.setAttribute("offset", Math.min(1, p + FEATHER));
}

let seen = false;
try { seen = sessionStorage.getItem("gular-intro") === "1"; } catch {}

let done = false;
function heroIn() {
  try { window.__gularHeroIn = performance.now(); window.dispatchEvent(new Event("gular:heroin")); } catch (e) {}
}
function finish(instant) {
  if (done) return;
  done = true;
  root.classList.add("intro-done");
  document.body.classList.remove("intro-lock");
  heroIn();
  if (!intro) return;
  if (instant) { intro.remove(); return; }
  setTimeout(() => intro.remove(), 120);
}

const EASE = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

let revealing = false;
function startReveal() {
  if (revealing || done) return;
  revealing = true;
  try { if (video) video.pause(); } catch {}
  alignVideo();
  setupMask(); setP(FROM);
  intro.classList.add("is-revealing"); // aplica la máscara de ondas a la intro
  heroIn(); // el hero real "nace" detrás mientras se corre el negro
  const t0 = performance.now();
  (function frame(now) {
    if (done) return;
    alignVideo();
    const t = Math.min(1, (now - t0) / REVEAL_MS);
    setP(FROM + EASE(t) * (TO - FROM));
    if (t >= 1) { finish(false); return; }
    requestAnimationFrame(frame);
  })(t0);
}

if (!intro || !video || !mask || reduce || seen) {
  finish(true);
} else {
  try { sessionStorage.setItem("gular-intro", "1"); } catch {}
  document.body.classList.add("intro-lock");
  window.scrollTo(0, 0);

  setVideoBase(); alignVideo(); setupMask();
  window.addEventListener("resize", () => { setVideoBase(); alignVideo(); setupMask(); }, { passive: true });

  // Ceremonia del video; al llegar a FREEZE_AT arrancamos la revelación de ondas.
  function watch() {
    if (done || revealing) return;
    alignVideo();
    if (video.currentTime >= FREEZE_AT) { startReveal(); return; }
    requestAnimationFrame(watch);
  }

  // Respaldos: si el video termina antes, si falla, o si se traba.
  video.addEventListener("ended", startReveal);
  video.addEventListener("error", () => finish(false));
  let fallback = setTimeout(startReveal, 8000);
  video.addEventListener("loadedmetadata", () => {
    clearTimeout(fallback);
    setVideoBase(); alignVideo(); setupMask();
    fallback = setTimeout(startReveal, (FREEZE_AT + 2) * 1000);
  });

  const play = video.play();
  if (play && typeof play.catch === "function") play.catch(() => startReveal());
  requestAnimationFrame(watch);
}
