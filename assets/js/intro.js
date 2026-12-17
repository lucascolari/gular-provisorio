/* =========================================================================
   Intro / ceremonia de Gular — VIDEO DE MARCA COMPLETO.
   El video del diseñador (introgular.mp4) hace toda la ceremonia: las partículas
   forman "gularagency", el fondo se revela con ondas y el video TERMINA JUSTO EN
   EL HERO REAL (mismo nav, mismo wordmark, mismo texto, mismo footer). Por eso lo
   reproducimos COMPLETO, llenando la pantalla, y al terminar fundimos la intro
   para descubrir el hero real que está detrás: el ensamble es limpio porque el
   último cuadro del video ES el hero. Silenciosa, scroll bloqueado, una sola vez
   por sesión. Con reduce-motion o en visitas repetidas, entra directo (sin intro).
   ========================================================================= */

const root = document.documentElement;
const intro = document.getElementById("intro");
const video = document.getElementById("introVideo");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FADE_MS = 450; // fundido final intro → hero real

let seen = false;
try { seen = sessionStorage.getItem("gular-intro") === "1"; } catch {}

let done = false;
function heroIn() {
  try { window.__gularHeroIn = performance.now(); window.dispatchEvent(new Event("gular:heroin")); } catch (e) {}
}
function finish() {
  if (done) return;
  done = true;
  root.classList.add("intro-done");
  document.body.classList.remove("intro-lock");
  heroIn();
  if (intro) intro.remove();
}

let leaving = false;
function fadeOut() {
  if (leaving || done) return;
  leaving = true;
  heroIn();                          // el hero real "nace" detrás
  if (intro) intro.classList.add("is-leaving"); // CSS: opacity 0 en FADE_MS
  setTimeout(finish, FADE_MS + 40);
}

if (!intro || !video || reduce || seen) {
  finish();
} else {
  try { sessionStorage.setItem("gular-intro", "1"); } catch {}
  document.body.classList.add("intro-lock");
  window.scrollTo(0, 0);

  // Al terminar el video (último cuadro = hero), fundimos al hero real.
  video.addEventListener("ended", fadeOut);
  video.addEventListener("error", fadeOut);

  // Respaldos: si "ended" no dispara (algunos navegadores), cortamos por duración.
  let fallback = setTimeout(fadeOut, 9000);
  video.addEventListener("loadedmetadata", () => {
    clearTimeout(fallback);
    const dur = (isFinite(video.duration) && video.duration > 0) ? video.duration : 4;
    fallback = setTimeout(fadeOut, dur * 1000 + 400);
  });

  const play = video.play();
  if (play && typeof play.catch === "function") play.catch(fadeOut);
}
