/* =========================================================================
   Intro / ceremonia de Gular — video de marca.
   Reproduce assets/media/intro.mp4 a pantalla completa sobre negro. El video
   termina formando el hero de Gular; para que NO se vea ese "hero horneado" y
   la intro se ENSAMBLE con el hero REAL del sitio, empalmamos (fundido) en el
   instante en que el wordmark ya llegó a su posición/tamaño final (HANDOFF),
   antes de que aparezcan los textos del hero dentro del video.
   Silenciosa, scroll bloqueado, una sola vez por sesión. Con reduce-motion o en
   visitas repetidas, entra directo (sin intro).
   ========================================================================= */

const root = document.documentElement;
const intro = document.getElementById("intro");
const video = document.getElementById("introVideo");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Segundo del video en que el wordmark "gularagency" ya está en la posición y
   el tamaño del hero real. Empalmamos acá: así el único cambio es un fundido
   suave wordmark→wordmark (alineados) y nunca se ve el hero horneado del video. */
const HANDOFF = 2.75;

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
  // Congelamos el cuadro del empalme para que el fundido sea un disolve limpio
  // (y el video no siga hasta mostrar su hero horneado).
  try { if (video) video.pause(); } catch {}
  intro.classList.add("is-hidden");
  setTimeout(() => intro.remove(), 1100);
}

if (!intro || !video || reduce || seen) {
  finish(true);
} else {
  try { sessionStorage.setItem("gular-intro", "1"); } catch {}
  document.body.classList.add("intro-lock");
  window.scrollTo(0, 0);

  // Empalme por tiempo: apenas el video alcanza HANDOFF, fundimos al hero real.
  function watch() {
    if (done) return;
    if (video.currentTime >= HANDOFF) { finish(false); return; }
    requestAnimationFrame(watch);
  }

  // Respaldos: si "ended" llega antes, si el video falla, o si se traba.
  video.addEventListener("ended", () => finish(false));
  video.addEventListener("error", () => finish(false));
  let fallback = setTimeout(() => finish(false), 20000);
  video.addEventListener("loadedmetadata", () => {
    clearTimeout(fallback);
    fallback = setTimeout(() => finish(false), (HANDOFF + 1.5) * 1000);
  });

  const play = video.play();
  if (play && typeof play.catch === "function") {
    play.catch(() => finish(false)); // si el autoplay se bloquea, entramos directo
  }
  requestAnimationFrame(watch);
}
