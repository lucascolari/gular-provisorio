/* =========================================================================
   Intro / ceremonia de Gular — video de marca.
   Reproduce assets/media/intro.mp4 sobre negro. El video forma el wordmark
   "gularagency"; para que la intro se ENSAMBLE con el hero REAL sin "escalón",
   posicionamos el video en runtime de modo que SU wordmark caiga EXACTO sobre el
   wordmark del hero (misma posición y tamaño, en cualquier pantalla). Al llegar
   al empalme (HANDOFF) congelamos y fundimos al hero real, que ya tiene su
   wordmark en el mismo lugar → el fundido no tiene salto.
   Silenciosa, scroll bloqueado, una sola vez por sesión. Con reduce-motion o en
   visitas repetidas, entra directo (sin intro).
   ========================================================================= */

const root = document.documentElement;
const intro = document.getElementById("intro");
const video = document.getElementById("introVideo");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Segundo del video en que CORTAMOS la intro. El video hace una ceremonia en
   blanco y negro (partículas → "gularagency" blanco sobre negro) y después
   INVIERTE a blanco (wordmark negro) y arma su propio "hero horneado" (fondo
   molecular + menú + subtítulo) que NO coincide con el hero real. Cortamos justo
   cuando termina la inversión (wordmark negro ya en su posición/tamaño final,
   fondo todavía claro), ANTES de que el video dibuje su menú/subtítulo. Ahí el
   wordmark es negro sólido igual que en el hero real, así el fundido es un
   disolve limpio wordmark→wordmark y nunca se ve el hero horneado del video. */
const HANDOFF = 2.5;

/* Geometría del wordmark DENTRO del frame del video (medida sobre el asset
   1920×1080): centro horizontal, centro vertical y ancho, como fracción del
   frame. Con esto, en runtime, escalamos y ubicamos el video para que su
   wordmark coincida EXACTO con el del hero real. */
const V_ASPECT = 1920 / 1080;
const V_WORD_CX = 0.497; // centro horizontal del wordmark (frac. del ancho)
const V_WORD_CY = 0.285; // centro vertical del wordmark (frac. del alto)
const V_WORD_W  = 0.946; // ancho del wordmark (frac. del ancho del frame)

const heroTitle = document.querySelector(".hero__title");

/* Mide el wordmark del hero real (texto "gular"+"agency", sin el texto oculto
   para lectores) y devuelve su centro y ancho en px de pantalla. */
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

/* Da al video su tamaño base (ancho de viewport, alto según su relación) y lo
   deja listo para transformar. Se llama al inicio y en cada resize. */
function setVideoBase() {
  if (!video) return;
  const VW = window.innerWidth;
  video.style.position = "absolute";
  video.style.left = "0";
  video.style.top = "0";
  video.style.width = VW + "px";
  video.style.height = (VW / V_ASPECT) + "px";
  video.style.objectFit = "fill"; // la caja ya tiene la relación del video: no deforma
  video.style.transformOrigin = "0 0";
}

/* Escala y traslada el video para que SU wordmark caiga EXACTO sobre el wordmark
   del hero real. Se recalcula cada frame (el hero puede terminar de ajustarse)
   y en cada resize, así el empalme es exacto en cualquier pantalla. */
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

let seen = false;
try { seen = sessionStorage.getItem("gular-intro") === "1"; } catch {}

let done = false;
function finish(instant) {
  if (done) return;
  done = true;
  root.classList.add("intro-done");
  document.body.classList.remove("intro-lock");
  // Avisamos al hero real que es su momento de "nacer": el fondo molecular
  // aparece desde blanco (ver liquid-bg.js y .mol-bg), así no se nota el salto
  // de fase del fondo entre el video de intro y el hero real.
  try {
    window.__gularHeroIn = performance.now();
    window.dispatchEvent(new Event("gular:heroin"));
  } catch (e) {}
  if (!intro) return;
  if (instant) { intro.remove(); return; }
  // Congelamos el cuadro del empalme (el wordmark ya está sobre el del hero) y
  // fundimos: el disolve es wordmark→wordmark, sin salto.
  try { if (video) video.pause(); } catch {}
  alignVideo(); // alineación final antes de congelar
  intro.classList.add("is-hidden");
  setTimeout(() => intro.remove(), 1100);
}

if (!intro || !video || reduce || seen) {
  finish(true);
} else {
  try { sessionStorage.setItem("gular-intro", "1"); } catch {}
  document.body.classList.add("intro-lock");
  window.scrollTo(0, 0);

  setVideoBase();
  alignVideo();
  window.addEventListener("resize", () => { setVideoBase(); alignVideo(); }, { passive: true });

  // Empalme por tiempo: apenas el video alcanza HANDOFF, fundimos al hero real.
  // Mientras tanto, mantenemos el wordmark del video alineado con el del hero
  // (el hero puede terminar de ajustar su tamaño con las fuentes). Cuando el
  // video empieza a invertirse (~2.0s) marcamos .intro-invert para que el fondo
  // de la intro también se vuelva blanco (así no quedan franjas y empalma).
  let inverted = false;
  function watch() {
    if (done) return;
    alignVideo();
    if (!inverted && video.currentTime >= 2.0) {
      inverted = true;
      intro.classList.add("intro-invert");
    }
    if (video.currentTime >= HANDOFF) { finish(false); return; }
    requestAnimationFrame(watch);
  }

  // Respaldos: si "ended" llega antes, si el video falla, o si se traba.
  video.addEventListener("ended", () => finish(false));
  video.addEventListener("error", () => finish(false));
  let fallback = setTimeout(() => finish(false), 20000);
  video.addEventListener("loadedmetadata", () => {
    clearTimeout(fallback);
    setVideoBase(); alignVideo();
    fallback = setTimeout(() => finish(false), (HANDOFF + 1.5) * 1000);
  });

  const play = video.play();
  if (play && typeof play.catch === "function") {
    play.catch(() => finish(false)); // si el autoplay se bloquea, entramos directo
  }
  requestAnimationFrame(watch);
}
