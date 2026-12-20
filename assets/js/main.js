/* =========================================================================
   Interacción de la landing de Gular (rediseño editorial)
   - Navegación (menú), año, reveals, formulario (mailto provisorio).
   - Índice de proyectos: cada fila (nombre serif) abre su caso (uno por vez).
   - Caso abierto = barra blanca (sans) + lienzo NEGRO que se recorre en
     horizontal (el scroll vertical lo mueve de derecha a izquierda).
     Funciona igual en desktop y en celular. Solo con reduce-motion se apila.
   (La intro/ceremonia se maneja en intro.js.)
   ========================================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const useNative = reduceMotion; // en móvil también recorremos en horizontal

/* ---------- Catálogo de proyectos ---------- */
function gallery(folder, from, to) {
  const items = [];
  for (let n = from; n <= to; n++) {
    const num = String(n).padStart(2, "0");
    items.push({ type: "image", src: `assets/media/proyectos/${folder}/${folder}-${num}.webp` });
  }
  return items;
}

const PROJECTS = [
  {
    slug: "triumph", name: "Triumph Argentina", cat: "Universo construido",
    desc: "Dirección, edición y posproducción de la campaña Rider Academy.",
    services: "Concepto creativo · Producción audiovisual · Edición y posproducción",
    caseTitle: "Triumph Argentina",
    hideHint: true,
    panels: [
      // Entrevista: pieza dominante, a PANTALLA COMPLETA y con sonido.
      { type: "video", src: "assets/media/video/triumph.mp4", poster: "assets/media/video/triumph.jpg", hero: true },
      // Carrusel: escena con el resto de las piezas.
      { scene: {
        pw: 2010, ph: 975,
        items: [
          // Foto del tanque (apaisada, centro-izq)
          { img: "assets/media/proyectos/triumph/triumph-01.webp", x: 398, top: 141, w: 619, h: 410, fit: "cover" },
          // Titular (grande, abajo-izq)
          { text: "Una historia\ncompartida.", x: 110, top: 735, w: 520, fs: 6.56, weight: 900, cls: "scene__head" },
          // Foto del motor (grande, toca arriba y sangra a la derecha; con el logo Triumph)
          { img: "assets/media/proyectos/triumph/triumph-engine-blend.webp", x: 1083, top: 0, w: 1010, h: 794, fit: "cover" },
          // Cuerpo de texto SUPERPUESTO sobre el motor (empieza en el negro, cae sobre el motor)
          { text: "Triumph nos convocó para anunciar la incorporación de Diego Graziosi a su Rider Academy. Detrás de la noticia encontramos una oportunidad: presentar al instructor desde aquello que lo conecta con quienes se suben a una moto.\n\nPropusimos una videoentrevista breve, centrada en su vínculo personal con el motociclismo. Desarrollamos el enfoque narrativo, realizamos la grabación y trabajamos la edición y la posproducción para que su voz y su experiencia condujeran el relato.\n\nEl resultado fue una presentación más humana: además de comunicar quién se incorpora, la pieza puso en primer plano la pasión compartida entre Diego y la comunidad Triumph.", x: 1017, top: 545, w: 720, fs: 1.75, cls: "scene__over" },
        ],
      } },
    ],
  },
  {
    slug: "yuze", name: "Yuze", cat: "Universo construido",
    desc: "Marca, sistema visual y campaña de lanzamiento para un banco digital.",
    services: "Branding · Sistema de marca · Campaña de lanzamiento",
    caseTitle: "Yuze Digital Bank",
    hideHint: true,
    panels: [
      // Apertura (desplegado): teléfono sobre tela verde "Because you can".
      { type: "image", src: "assets/media/proyectos/yuze/hero-silk.webp", srcMobile: "assets/media/proyectos/yuze/hero-mobile.webp", hero: true },
      // Carrusel = una sola escena flotante con las coordenadas EXACTAS del boceto (PDF).
      { scene: {
        pw: 7344, ph: 975,
        items: [
          // Interfaz (arranque del recorrido)
          { video: "assets/media/video/yuze-hero.mp4", poster: "assets/media/proyectos/yuze/app-wallet.webp", x: 1, y: -2, w: 1248, h: 706, fit: "cover" },
          { text: "Yuze se preparaba para salir al mercado desde Emiratos Árabes Unidos. Ya tenía nombre, logo y una estrategia inicial. El desafío era transformar esa base en una marca con una forma propia de presentarse, explicar su propuesta y conectar con las personas.", x: 1320, top: 262, w: 250, fs: 2.0 },
          { text: "A partir de una identidad inicial.\n*Un universo por construir.*", x: 1320, top: 650, w: 760, fs: 5.0, cls: "scene__head" },
          // Sistema de marca (collage del brandbook, escalas/alturas/superposiciones del boceto)
          // Posiciones del boceto, pero con bordes RECTOS (sin perspectiva); apilado con z-index
          { img: "assets/media/proyectos/yuze/bb-05-tone.webp", x: 3369, y: 432, w: 644, h: 362, shadow: true, z: 1 },
          { img: "assets/media/proyectos/yuze/bb-01-portada.webp", x: 1756, y: 447, w: 619, h: 348, shadow: true, z: 2 },
          { img: "assets/media/proyectos/yuze/bb-04-graphic.webp", x: 2238, y: 447, w: 619, h: 348, shadow: true, z: 3 },
          { img: "assets/media/proyectos/yuze/next-gen.webp", x: 2732, y: -3, w: 1280, h: 320, shadow: true, z: 4 },
          { img: "assets/media/proyectos/yuze/bb-03-compositional.webp", x: 2732, y: 251, w: 638, h: 362, shadow: true, z: 5 },
          { img: "assets/media/proyectos/yuze/bb-02-clearspace.webp", x: 2833, y: 613, w: 644, h: 362, shadow: true, z: 6 },
          // Refinamiento + prompt maestro
          { text: "Refinamos su estrategia\n*y desarrollamos el sistema*", x: 4200, top: 444, w: 720, fs: 4.8, cls: "scene__head" },
          { text: "Refinamos su estrategia visual y verbal, el manual de marca y el concepto de campaña. Esa dirección tomó forma en imágenes, guiones, animaciones y contenidos para su lanzamiento. Para sostenerla, creamos un prompt maestro, afinado mediante pruebas visuales, que traduce el universo conceptual de Yuze en criterios para producir nuevas piezas.", x: 4200, top: 652, w: 540, fs: 1.9 },
          // Campaña (piezas de freelancer, VIDEOS en reproducción)
          { video: "assets/media/video/yuze-ad1.mp4", poster: "assets/media/proyectos/yuze/ad-work.webp", x: 5126, y: 458, w: 291, h: 517, fit: "cover" },
          { video: "assets/media/video/yuze-ad2.mp4", poster: "assets/media/proyectos/yuze/ad-hey.webp", x: 5574, y: -3, w: 284, h: 506, fit: "cover" },
          // El resultado: título en dos líneas debajo del video; cuerpo SUPERPUESTO sobre el video
          { text: "fue un ecosistema de comunicación que conecta identidad, campaña y contenido bajo un mismo lenguaje, y que Yuze continúa aplicando y desarrollando.", x: 5574, top: 250, w: 200, fs: 1.8, cls: "scene__over" },
          { text: "*El\nresultado*", x: 5126, top: 585, w: 400, fs: 4.4, cls: "scene__head" },
          // Producto en mano: la tarjeta va DETRÁS del teléfono y arranca donde este termina (continuidad)
          { img: "assets/media/proyectos/yuze/cards.webp", x: 6160, y: 520, w: 760, h: 430, fit: "contain" },
          { img: "assets/media/proyectos/yuze/phones-app.webp", x: 5778, y: 391, w: 675, h: 422, fit: "contain" },
          // Línea de capacidades
          { text: "Estrategia · Sistema de marca · Dirección de arte · Campaña de lanzamiento · Motion graphics y contenido", x: 5900, top: 820, w: 620, fs: 1.9, cls: "scene__strong" },
          // Cierre: mosaico de contenidos (carrusel de Instagram)
          { img: "assets/media/proyectos/yuze/mosaico.webp", x: 6903, y: -2, w: 441, h: 976, fit: "cover" },
        ],
      } },
    ],
  },
  {
    slug: "noormenaa", name: "Noormenaa", cat: "Universo construido",
    desc: "Diseño y desarrollo de la identidad de una agencia creativa.",
    services: "Diseño y desarrollo de identidad de marca",
    caseTitle: "Noormenaa Agency",
    hideHint: true,
    panels: [
      // Hero: cielo + wordmark Noormenaa, a pantalla completa.
      { type: "image", src: "assets/media/proyectos/noormenaa/hero.webp", srcMobile: "assets/media/proyectos/noormenaa/hero-mobile.webp", hero: true },
      // Carrusel = una sola escena flotante con las coordenadas EXACTAS del boceto (PDF).
      { scene: {
        pw: 8000, ph: 975,
        items: [
          // Apertura: manifiesto "03"
          { img: "assets/media/proyectos/noormenaa/p-03.webp", x: -3, y: -2, w: 1256, h: 707 },
          { text: "El punto de partida fue un nombre y una breve descripción sensorial. El desafío era convertir esa intención en una marca: encontrar un concepto que le diera dirección y construir un universo visual capaz de expresar una mirada propia.", x: 1288, top: 261, w: 290, fs: 2.0 },
          { text: "De una sensación,\n*a una identidad.*", x: 1288, top: 630, w: 400, fs: 6.6, cls: "scene__head" },
          // Sistema de identidad
          { img: "assets/media/proyectos/noormenaa/clearspace-1.webp", x: 1756, top: 0, w: 643, h: 362 },
          { img: "assets/media/proyectos/noormenaa/clearspace-2.webp", x: 2413, top: 0, w: 643, h: 362 },
          { img: "assets/media/proyectos/noormenaa/p-01.webp", x: 1756, top: 376, w: 643, h: 362 },
          { img: "assets/media/proyectos/noormenaa/monolith.webp", x: 2413, top: 376, w: 643, h: 362 },
          // Luz como principio de identidad + laptop
          { text: "*Desarrollamos la luz como\nprincipio de identidad.*", x: 3207, top: 0, w: 680, fs: 5.6, cls: "scene__head" },
          { text: "El manual reúne las decisiones que ayudan a revelar, orientar y transformar información en significado: el logotipo, el sistema cromático, las tipografías y el lenguaje de imágenes. Reunimos estas decisiones en un manual que permite expresar y ampliar el universo de Noormenaa.", x: 3888, top: 116, w: 470, fs: 2.0 },
          { video: "assets/media/video/noor-laptop.mp4", poster: "assets/media/proyectos/noormenaa/laptop.webp", x: 3207, top: 348, w: 1151, h: 658, fit: "cover" },
          // Paleta cromática (imagen HD)
          { img: "assets/media/proyectos/noormenaa/palette.webp", x: 4440, top: 212, w: 620, h: 373, fit: "contain" },
          // Paisaje "06"
          { img: "assets/media/proyectos/noormenaa/sea.webp", x: 5193, y: 321, w: 1162, h: 654 },
          { text: "Hoy, Noormenaa es una agencia de marketing internacional que utiliza el manual y el universo construido como base de su comunicación. Una intención sensorial transformada en un lenguaje propio, con criterios para sostenerlo mientras la marca crece.", x: 5193, top: 700, w: 1162, fs: 2.1, cls: "scene__strong", align: "center" },
          // Cierre: Instagram
          { img: "assets/media/proyectos/noormenaa/phone.webp", x: 6500, y: -3, w: 1500, h: 978, fit: "contain" },
        ],
      } },
    ],
  },
  {
    slug: "jolly", name: "Jolly Hygge", cat: "Universo construido",
    desc: "Sistema de identidad de marca y manual de uso.",
    services: "Diseño y desarrollo de identidad de marca.",
    caseTitle: "Jolly Hygge",
    hideHint: true,
    panels: [
      // Hero: frasco de peanut butter a pantalla completa (como los demás casos).
      { type: "image", src: "assets/media/proyectos/jolly/hero.webp", srcMobile: "assets/media/proyectos/jolly/hero-mobile.webp", hero: true },
      // Escena = coordenadas EXACTAS del boceto (PDF 7343 x 975, mapeo 1:1).
      // esc-1..4 son videos; esc-5..8 imágenes. Los poster son esc-N.jpg.
      { scene: {
        pw: 7343, ph: 975,
        items: [
          { video: "assets/media/proyectos/jolly/esc-1.mp4", poster: "assets/media/proyectos/jolly/esc-1.jpg", x: 1, top: 270, w: 1248, h: 705 },
          { video: "assets/media/proyectos/jolly/esc-2.mp4", poster: "assets/media/proyectos/jolly/esc-2.jpg", x: 1973, top: 264, w: 737, h: 414 },
          { video: "assets/media/proyectos/jolly/esc-3.mp4", poster: "assets/media/proyectos/jolly/esc-3.jpg", x: 2710, top: 0, w: 766, h: 431 },
          { video: "assets/media/proyectos/jolly/esc-4.mp4", poster: "assets/media/proyectos/jolly/esc-4.jpg", x: 2710, top: 420, w: 990, h: 555 },
          { img: "assets/media/proyectos/jolly/esc-5.webp", x: 3700, top: 420, w: 605, h: 341 },
          { img: "assets/media/proyectos/jolly/esc-6.webp", x: 4304, top: 420, w: 605, h: 341 },
          { img: "assets/media/proyectos/jolly/esc-7.webp", x: 5217, top: 162, w: 761, h: 428 },
          { img: "assets/media/proyectos/jolly/esc-8.webp", x: 6287, top: 0, w: 1056, h: 975 },
          { text: "Jolly Hygge llegó con un nombre, un logo y una primera idea conceptual. El desafío era desarrollar una identidad propia y trasladarla a sus productos.", x: 1342, top: 264, w: 245, fs: 2.05 },
          { text: "Una forma\nde vivir.\n*Una identidad\npara expresarla.*", x: 1339, top: 651, w: 496, fs: 6.56, cls: "scene__head" },
          { text: "Desarrollamos el concepto de marca, su universo visual y el diseño de sus envases alrededor de una misma búsqueda: conectar la alimentación basada en plantas con el disfrute de lo cotidiano.", x: 1973, top: 785, w: 399, fs: 2.05 },
          { text: "Encontramos en la filosofía Hygge un punto de partida: el placer de lo simple, la calidez y el equilibrio entre el movimiento y la pausa.", x: 3607, top: 156, w: 242, fs: 2.05 },
          { text: "Esa sensibilidad orientó la elección de colores, tipografías, texturas e imágenes. Una manera de expresar la marca desde situaciones cercanas, materiales naturales y pequeños momentos de disfrute.", x: 4001, top: 158, w: 911, fs: 3.28 },
          { text: "Una identidad que puede continuar.\nReunimos el desarrollo en un manual que establece cómo se presenta, se expresa y se aplica Jolly Hygge.\nEl resultado fue un sistema visual documentado: una base para desarrollar nuevos envases, contenidos y experiencias con un criterio común.", x: 3975, top: 802, w: 927, fs: 2.05, align: "center" },
          { text: "*El concepto\ntoma forma.*", x: 5211, top: 637, w: 341, fs: 5.95, cls: "scene__head" },
          { text: "Llevamos esa personalidad al packaging, combinando información clara, recursos gráficos propios y una identidad compartida entre las distintas variedades.", x: 5640, top: 657, w: 333, fs: 2.36 },
          { text: "Concepto y estrategia de marca · Sistema visual · Packaging · Manual de marca.", x: 6390, top: 921, w: 855, fs: 2.36 },
        ],
      } },
    ],
  },
  {
    slug: "team-uniforms", name: "Team Uniforms", cat: "Solución digital",
    desc: "Diseño y desarrollo del sitio web de la marca.",
    services: "Diseño · Desarrollo web",
    caseTitle: "Team Uniforms",
    hideHint: true,
    panels: [
      // Presentación: video del buzo (intro) a pantalla completa (cover). Versión
      // de computadora (src): 1920x1080 con el buzo centrado y aire alrededor (negro
      // de la escena) para que el cover nunca recorte la capucha en ninguna pantalla,
      // sin barras visibles; versión vertical para celular (srcMobile). El loader
      // elige según el ancho. H.264 (anda en todos los navegadores).
      { type: "video", src: "assets/media/proyectos/team-uniforms/intro.mp4?v=20261220a", srcMobile: "assets/media/proyectos/team-uniforms/intro-mobile.mp4", poster: "assets/media/proyectos/team-uniforms/intro-poster.webp?v=20261220a", hero: true, mute: true },
      // Escena = coordenadas EXACTAS del boceto (PDF 6702 x 975, mapeo 1:1).
      // Imágenes placeholder recortadas del boceto (a reemplazar por las de alta
      // calidad del cliente). Textos VIVOS (tipografía de marca).
      { scene: {
        pw: 6702, ph: 975,
        items: [
          // --- Imágenes (debajo de los textos) ---
          { img: "assets/media/proyectos/team-uniforms/ph-1-tees.jpg", x: 0, top: 0, w: 1822.3, h: 975, fit: "cover" },
          { img: "assets/media/proyectos/team-uniforms/ph-3-webdark.jpg", x: 2389.8, top: 255, w: 994.4, h: 486, fit: "cover" },
          { img: "assets/media/proyectos/team-uniforms/ph-4-webwhite.jpg", x: 2390, top: 736, w: 994, h: 239, fit: "cover" },
          // Videos verticales (9:16) en sus slots, completos (aspecto = caja, sin recorte).
          { video: "assets/media/proyectos/team-uniforms/laptop.mp4", poster: "assets/media/proyectos/team-uniforms/laptop-poster.jpg", x: 4054, top: 10, w: 351, h: 624, fit: "cover" },
          { video: "assets/media/proyectos/team-uniforms/sewing.mp4", poster: "assets/media/proyectos/team-uniforms/sewing-poster.jpg", x: 4652.9, top: 0, w: 716, h: 600, fit: "cover", pos: "center top" },
          { video: "assets/media/proyectos/team-uniforms/tee.mp4", poster: "assets/media/proyectos/team-uniforms/tee-poster.jpg", x: 6095.8, top: -13, w: 606.5, h: 1077, fit: "cover" },
          // --- Textos (encima) ---
          // 1) Intro: el titular "El primer diseño / fue el negocio." va incluido
          //    en ph-1-tees (viene sobre la manga, tal cual el boceto). El párrafo
          //    es texto vivo. (Al reemplazar por imagen HQ limpia, restaurar el
          //    titular como texto vivo: x:1339, top:260.8, fs:6.56, scene__head w800.)
          { text: "Team Uniforms partía de representar en Argentina a una fábrica de indumentaria en Pakistán. Al recibir consultas, detectamos una limitación del modelo: ofrecer fabricación no resolvía lo que esos proyectos necesitaban primero.", x: 1923, top: 446.9, w: 252, fs: 2.06, lh: 1.343 },
          // 2) Frase centrada sobre el mockup del sitio
          { text: "Llegaban ideas, pero faltaban decisiones sobre las prendas, especificaciones y un proceso para avanzar.\nEncontramos ahí la oportunidad de replantear el negocio.", x: 2372, top: 88.9, w: 1030, fs: 2.06, lh: 1.343, cls: "scene__strong", align: "center" },
          // 3) Decidir antes de producir + párrafo (junto a la laptop)
          // (bajado 16: el final del párrafo queda alineado con el fin de la laptop, y=634)
          { text: "Decidir antes\nde producir.", x: 3602, top: 280.2, w: 240, fs: 3.69, lh: 1.361, cls: "scene__head", weight: 800 },
          { text: "Transformamos ideas abiertas en decisiones concretas sobre la prenda. <strong><em>Asesoramiento, diseño y tech packs</em></strong> para que cada proyecto llegue a fábrica con especificaciones claras y un proceso ordenado.", x: 3602, top: 417.9, w: 245, fs: 2.06, lh: 1.343 },
          // 4) Titular grande sobre la confección: ancho = imagen de confección (716),
          //    alineado a su izquierda (x=4653) y top al fin de la laptop (y=634).
          { text: "Un proyecto propio.\nUna intervención integral.", x: 4653, top: 634, w: 730, fs: 6.34, lh: 1.345, cls: "scene__head", weight: 800 },
          // 5) Cierre: heading + párrafo (junto a la remera final)
          { text: "Un proyecto propio.\nUna intervención integral.\nTeam Uniforms pasó de la representación comercial a una propuesta que integra asesoramiento, diseño y preparación para producción. Un proyecto propio donde estrategia, creatividad, producción y desarrollo responden a una misma dirección.", x: 5575, top: 335.6, w: 345, fs: 2.36, lh: 1.043, weight: 500 },
        ],
      } },
    ],
  },
  {
    slug: "martegani", name: "Martegani Bienes & Raíces", cat: "Estrategia y desarrollo",
    desc: "Consultoría, estrategia y desarrollo del sitio web.",
    services: "Consultoría · Estrategia digital · Diseño y desarrollo web",
    caseTitle: "Martegani Bienes & Raíces",
    hideHint: true,
    panels: [
      // Presentación: video de intro del diseñador (recorrido del sitio Martegani en el
      // laptop), a pantalla completa. Mudo + loop. Poster = hero.webp (laptop cargando).
      { type: "video", src: "assets/media/proyectos/martegani/intro.mp4?v=20261220c", poster: "assets/media/proyectos/martegani/hero.webp?v=20261220c", hero: true, mute: true },
      // Escena = boceto del diseñador EXACTO (PDF 6865 x 975) como capa base (texto + layout),
      // con las imágenes/videos reales en alta calidad superpuestos en las posiciones exactas
      // de cada imagen embebida del boceto (bbox medidos del PDF, en coords de escena 1:1).
      { scene: {
        pw: 6865, ph: 975,
        items: [
          { img: "assets/media/proyectos/martegani/scene.webp?v=20261220b", x: 0, top: 0, w: 6865, h: 975 },
          // #0 cluster de tarjetas (izquierda) — PNG transparente, aspecto exacto (1.527)
          { img: "assets/media/proyectos/martegani/img1.webp?v=20261220c", x: 138, top: 142, w: 1063, h: 696, fit: "fill" },
          // #1 mockups flotantes (centro) — PNG transparente
          { img: "assets/media/proyectos/martegani/img2.webp?v=20261220c", x: 2392, top: 1, w: 1634, h: 974, fit: "fill" },
          // #2 rascacielos (der.) — video
          { video: "assets/media/proyectos/martegani/vid3.mp4?v=20261220c", poster: "assets/media/proyectos/martegani/vid3-poster.webp?v=20261220c", x: 4292, top: 655, w: 782, h: 320, fit: "cover" },
          // #3 edificio balcones (der.) — video
          { video: "assets/media/proyectos/martegani/vid4.mp4?v=20261220c", poster: "assets/media/proyectos/martegani/vid4-poster.webp?v=20261220c", x: 5295, top: 0, w: 803, h: 394, fit: "cover" },
          // #4 costanera vertical (extremo der.) — video, aspecto exacto (0.566)
          { video: "assets/media/proyectos/martegani/vid5.mp4?v=20261220c", poster: "assets/media/proyectos/martegani/vid5-poster.webp?v=20261220c", x: 6314, top: 1, w: 551, h: 974, fit: "cover" },
        ],
      } },
    ],
  },
  {
    slug: "envision", name: "Envision", cat: "Universo construido",
    desc: "Showreel de marca y campaña audiovisual integral.",
    services: "Dirección · Producción audiovisual · Postproducción",
    logo: "Envision",
    statement: "La ambición de la marca,\nen movimiento.",
    media: [{ type: "video", src: "assets/media/video/envision.mp4", poster: "assets/media/video/envision.jpg" }],
    body: [
      "Envision quería mostrar su ambición con un lenguaje audiovisual a la altura. Trabajamos un showreel de marca y una campaña que hablan el mismo idioma visual.",
      "Nos ocupamos de la dirección, la edición y la postproducción, cuidando el pulso del montaje y la coherencia de la imagen en cada pieza.",
      "El resultado es una marca que se percibe sólida y en movimiento, lista para pantallas y presentaciones.",
    ],
  },
];

/* ---------- Render del índice ---------- */
const indexEl = document.getElementById("proyectos");

function mediaPanel(m, p, i) {
  const label = `${p.name} — ${p.cat}, proyecto de Gular`;
  const full = m.hero ? " case__panel--full" : (m.bleed ? " case__panel--bleed" : (m.slide ? " case__panel--slide" : (m.full ? " case__panel--shot" : "")));
  if (m.type === "video") {
    // Video "hero": a pantalla completa. Con sonido al mirarlo, salvo que lleve mute.
    const sound = (m.hero && !m.mute) ? ` data-hero` : ` muted`;
    const vcss = [];
    if (m.fit) vcss.push(`object-fit:${m.fit}`);
    if (m.pos) vcss.push(`object-position:${m.pos}`);
    const vstyle = vcss.length ? ` style="${vcss.join(";")}"` : "";
    // Variante vertical para celular: el loader elige el src según el ancho (un solo
    // <video>, no carga los dos). En celular el hero --full se muestra en cover.
    const srcM = m.srcMobile ? ` data-src-m="${m.srcMobile}"` : "";
    return `<div class="case__panel case__panel--media${full}">
      <div class="case__media">
        <video data-src="${m.src}"${srcM} poster="${m.poster}" loop playsinline preload="none"${sound}${vstyle} aria-label="${label}"></video>
      </div></div>`;
  }
  const styleBits = [];
  if (m.fit) styleBits.push(`object-fit:${m.fit}`); // ej. "contain": muestra la imagen entera sin recortar
  if (m.pos) styleBits.push(`object-position:${m.pos}`);
  const posStyle = styleBits.length ? ` style="${styleBits.join(";")}"` : "";
  const alt = `${p.name} — ${p.cat} (${i + 1})`;
  // Variante vertical para celular (ej. hero de Jolly): dos <img>, se alternan por CSS.
  const imgHTML = m.srcMobile
    ? `<img class="case__img-d" data-src="${m.src}" alt="${alt}" loading="lazy"${posStyle} /><img class="case__img-m" data-src="${m.srcMobile}" alt="${alt}" loading="lazy"${posStyle} />`
    : `<img data-src="${m.src}" alt="${alt}" loading="lazy"${posStyle} />`;
  return `<div class="case__panel case__panel--media${full}">
    <div class="case__media">${imgHTML}</div></div>`;
}

function statementPanel(text, opts) {
  opts = opts || {};
  const cls = opts.sans ? " case__statement--sans" : "";
  const align = opts.align ? ` case__panel--${opts.align}` : "";
  // *negrita* → <strong>
  const html = text.replace(/\n/g, "<br />").replace(/\*(.+?)\*/g, "<strong>$1</strong>");
  return `<div class="case__panel case__panel--statement${align}"><p class="case__statement${cls}">${html}</p></div>`;
}
function bodyPanel(paragraphs, logo) {
  const bodyHTML = paragraphs.map((t) => `<p class="case__body-p">${t}</p>`).join("");
  return `<div class="case__panel case__panel--body">${logo ? `<span class="case__logo">${logo}</span>` : ""}${bodyHTML}</div>`;
}
// Paleta cromática (swatches en ladrillo, sobre el negro).
function palettePanel(rows) {
  const html = rows.map((r) => `<div class="palette__row">${r.map((c) => `<span class="palette__chip" style="background:${c}"></span>`).join("")}</div>`).join("");
  return `<div class="case__panel case__panel--palette"><div class="palette">${html}</div></div>`;
}
// Escena: TODO el carrusel como una sola composición flotante con las
// coordenadas EXACTAS del boceto (PDF). Cada item se posiciona en % sobre el
// lienzo del PDF (ancho pw × alto ph, pt). Imágenes con `y` (origen abajo, como
// el PDF); textos/cajas con `top` (origen arriba). El scroll horizontal recorre
// la escena = experiencia de carrusel flotante.
function paletteRows(rows) {
  return `<div class="palette">${rows.map((r) => `<div class="palette__row">${r.map((c) => `<span class="palette__chip" style="background:${c}"></span>`).join("")}</div>`).join("")}</div>`;
}
function scenePanel(scene, p) {
  const PW = scene.pw, PH = scene.ph;
  const pc = (v, tot) => (v / tot * 100).toFixed(3);
  const items = scene.items.map((it) => {
    const topPt = (it.top != null) ? it.top : (PH - it.y - it.h);
    const base = `left:${pc(it.x, PW)}%;top:${pc(topPt, PH)}%;width:${pc(it.w, PW)}%;`;
    if (it.img) {
      const extra = (it.shadow ? "box-shadow:0 22px 60px rgba(0,0,0,0.6);" : "") + (it.z != null ? `z-index:${it.z};` : "") + (it.tf ? `transform:${it.tf};` : "");
      return `<img class="scene__img" data-src="${it.img}" alt="${p.name} — ${p.cat}" loading="lazy" style="${base}height:${pc(it.h, PH)}%;object-fit:${it.fit || "cover"}${it.pos ? `;object-position:${it.pos}` : ""};${extra}" />`;
    }
    if (it.video) return `<div class="scene__vid" style="${base}height:${pc(it.h, PH)}%"><video data-src="${it.video}" poster="${it.poster || ""}" loop muted playsinline preload="none"${it.sound ? " data-scene-sound" : ""} style="object-fit:${it.fit || "cover"}${it.pos ? `;object-position:${it.pos}` : ""}${it.sound ? ";cursor:pointer" : ""}"></video></div>`;
    if (it.palette) return `<div class="scene__palette" style="${base}">${paletteRows(it.palette)}</div>`;
    if (it.text != null) {
      const html = it.text.replace(/\n/g, "<br />").replace(/\*(.+?)\*/g, "<strong>$1</strong>");
      return `<div class="scene__text${it.cls ? " " + it.cls : ""}" style="${base}font-size:${it.fs || 2}cqh${it.weight ? `;font-weight:${it.weight}` : ""}${it.lh ? `;line-height:${it.lh}` : ""}${it.align ? `;text-align:${it.align}` : ""}">${html}</div>`;
    }
    return "";
  }).join("");
  return `<div class="case__panel case__panel--scene"><div class="scene" style="aspect-ratio:${PW} / ${PH}">${items}</div></div>`;
}
// Un panel puede ser media, statement, body, paleta o escena.
function panelHTML(panel, p, i) {
  if (panel.statement) return statementPanel(panel.statement, panel);
  if (panel.palette) return palettePanel(panel.palette);
  if (panel.scene) return scenePanel(panel.scene, p);
  if (panel.body) return bodyPanel(panel.body, panel.logo);
  return mediaPanel(panel, p, i);
}

function renderProject(p) {
  let panels;
  if (p.panels) {
    // Orden de paneles a medida (ej. Yuze).
    panels = p.panels.map((pan, i) => panelHTML(pan, p, i)).join("");
  } else {
    // Estructura por defecto: media(s) → statement → cuerpo → outro.
    const outroHTML = (p.outro || []).map((m, i) => mediaPanel(m, p, p.media.length + i)).join("");
    panels = [
      ...p.media.map((m, i) => mediaPanel(m, p, i)),
      statementPanel(p.statement),
      bodyPanel(p.body, p.logo),
      outroHTML,
    ].join("");
  }

  return `<article class="proj" data-slug="${p.slug}">
    <button class="proj__row" aria-expanded="false" aria-controls="case-${p.slug}">
      <span class="proj__name">${p.name}</span>
      <span class="proj__cat">${p.cat}</span>
      <span class="proj__desc">${p.desc}</span>
      <span class="proj__chev" aria-hidden="true"></span>
    </button>
    <div class="proj__case" id="case-${p.slug}" hidden>
      <div class="case__pin">
        <button class="case__bar" aria-label="Cerrar ${p.name}">
          <span class="iso" aria-hidden="true"><span class="iso__top"></span><span class="iso__tail"></span></span>
          <span class="case__bar-head">
            <span class="case__bar-title">${p.caseTitle || p.name}</span>
            <span class="case__bar-services">${p.services}</span>
          </span>
        </button>
        <div class="case__track">${panels}</div>
        ${p.hideHint ? "" : '<div class="case__hint">Scrollea ↓ · recorré →</div>'}
      </div>
    </div>
  </article>`;
}

indexEl.innerHTML = '<h2 class="sr-only">Proyectos de Gular</h2>' + PROJECTS.map(renderProject).join("");
if (useNative) indexEl.setAttribute("data-native", "");

/* ---------- Aparición POR RENGLONES (SOLO textos de los proyectos) ----------
   Envolvemos cada palabra en <span class="gl-w"> (respetando <strong>/<br>) y,
   al entrar en pantalla, encendemos renglón por renglón. Animamos opacidad + un
   leve desplazamiento que vuelve a 0: la posición en reposo no cambia. No toca el
   índice, la barra ni los textos de la web. En reduce-motion no se hace nada. */
if (!reduceMotion) {
  const GL_SEL = ".case__track .scene__text, .case__track .case__statement, .case__track .case__body-p";

  const glWrap = (node) => {
    Array.prototype.slice.call(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        if (!/\S/.test(n.nodeValue)) return;              // solo espacios → se deja igual
        const frag = document.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach((p) => {
          if (p === "") return;
          if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
          else { const s = document.createElement("span"); s.className = "gl-w"; s.textContent = p; frag.appendChild(s); }
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1 && n.nodeName !== "BR") {
        glWrap(n);                                         // recursa dentro de <strong>
      }
    });
  };

  const glLines = (el) => {
    let top = null, line = -1;
    el.querySelectorAll(".gl-w").forEach((w) => {
      const t = w.offsetTop;                               // posición real del renglón
      if (top === null || t > top + 4) { line++; top = t; }
      w.style.setProperty("--l", line);
    });
    el.dataset.glReady = "1";
  };

  const glIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      if (!e.target.dataset.glReady) glLines(e.target);
      e.target.classList.add("is-in");
      glIO.unobserve(e.target);
    }
  }, { threshold: 0.18 });

  document.querySelectorAll(GL_SEL).forEach((el) => {
    glWrap(el);
    el.classList.add("gl-rv");
    glIO.observe(el);
  });
}

/* ---------- Apertura / cierre de casos (uno por vez) ---------- */
let openProj = null;      // <article> abierto
let openCase = null;      // su .proj__case
let openTrack = null;     // su .case__track
let overflow = 0;         // px horizontales a recorrer
let heroVideo = null;     // video "hero" (full screen + sonido) del caso abierto
let heroPanelW = 0;       // ancho del panel del video hero
let sceneSoundVideo = null; // video DENTRO de la escena que lleva sonido (suena cuando está a la vista)

function navHeight() {
  const v = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10);
  return Number.isFinite(v) ? v : 72;
}

function playVideo(v) {
  const pr = v.play();
  if (pr && pr.catch) pr.catch(() => {
    // Si el navegador bloquea el autoplay con sonido, reproducimos en silencio
    // y marcamos que hace falta un toque del usuario para activarlo.
    if (!v.muted) { v.muted = true; v.dataset.needsTap = "1"; const p2 = v.play(); if (p2 && p2.catch) p2.catch(() => {}); }
  });
}
function loadMedia(caseEl) {
  const mobile = window.matchMedia("(max-width: 860px)").matches;
  caseEl.querySelectorAll("[data-src]").forEach((el) => {
    // Si hay variante de celular (data-src-m), se usa en pantallas chicas.
    if (!el.src) el.src = (mobile && el.dataset.srcM) ? el.dataset.srcM : el.dataset.src;
    if (el.tagName === "VIDEO") {
      if (el.hasAttribute("data-hero")) el.muted = false; // el hero arranca con sonido
      playVideo(el);
    } else if (el.tagName === "IMG" && !el.complete) {
      // El ancho del panel puede depender del tamaño real de la foto (celular):
      // re-medimos el recorrido cuando la imagen termina de cargar.
      el.addEventListener("load", () => measureOpen(), { once: true });
    }
  });
}
function stopMedia(caseEl) {
  caseEl.querySelectorAll("video").forEach((v) => { v.pause(); v.muted = true; });
}

function measureOpen() {
  if (!openCase || useNative) return;
  const vw = document.documentElement.clientWidth;
  overflow = Math.max(0, openTrack.scrollWidth - vw);
  const pinH = window.innerHeight - navHeight();
  openCase.style.height = (pinH + overflow) + "px";
  if (heroVideo) { const panel = heroVideo.closest(".case__panel"); heroPanelW = panel ? panel.offsetWidth : 0; }
  updateTrack();
}

function updateTrack() {
  if (!openCase || useNative) return;
  const rect = openCase.getBoundingClientRect();
  const scrolled = Math.min(Math.max(navHeight() - rect.top, 0), overflow);
  const progress = overflow > 0 ? scrolled / overflow : 0;
  const tx = -overflow * progress;
  openTrack.style.transform = `translate3d(${tx}px,0,0)`;

  // Sonido del video hero: suena solo mientras el video ocupa la pantalla.
  if (heroVideo && heroPanelW > 0) {
    const vw = document.documentElement.clientWidth;
    const visible = Math.max(0, Math.min(vw, tx + heroPanelW) - Math.max(0, tx));
    const onVideo = visible > vw * 0.5;
    if (onVideo) {
      if (heroVideo.dataset.needsTap !== "1") heroVideo.muted = false;
      if (heroVideo.paused) playVideo(heroVideo);
    } else {
      heroVideo.muted = true;
    }
  }

  // Sonido de un video dentro de la escena: suena mientras está mayormente a la vista.
  if (sceneSoundVideo) {
    const vw = document.documentElement.clientWidth;
    const r = sceneSoundVideo.getBoundingClientRect();
    const vis = Math.max(0, Math.min(vw, r.right) - Math.max(0, r.left));
    const onScreen = r.width > 0 && vis > r.width * 0.55;
    if (onScreen) {
      if (sceneSoundVideo.dataset.needsTap !== "1") sceneSoundVideo.muted = false;
      if (sceneSoundVideo.paused) playVideo(sceneSoundVideo);
    } else {
      sceneSoundVideo.muted = true;
    }
  }
}

function closeProject() {
  if (!openProj) return;
  const caseEl = openCase;
  const art = openProj;
  art.removeAttribute("data-open");
  art.querySelector(".proj__row").setAttribute("aria-expanded", "false");
  caseEl.style.height = "";
  caseEl.style.transform = "";
  stopMedia(caseEl);
  caseEl.setAttribute("hidden", "");
  openProj = openCase = openTrack = null; overflow = 0;
  heroVideo = null; heroPanelW = 0; sceneSoundVideo = null;
  if (typeof updateNavState === "function") updateNavState();
  // Volvemos la fila a la vista.
  const y = window.scrollY + art.getBoundingClientRect().top - navHeight() - 8;
  window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? "auto" : "smooth" });
}

function openProject(proj) {
  if (openProj === proj) { closeProject(); return; }
  closeProject();

  openProj = proj;
  openCase = proj.querySelector(".proj__case");
  openTrack = proj.querySelector(".case__track");
  openCase.removeAttribute("hidden");
  proj.setAttribute("data-open", "");
  proj.querySelector(".proj__row").setAttribute("aria-expanded", "true");
  if (typeof updateNavState === "function") updateNavState();
  if (openTrack) openTrack.style.transform = "translate3d(0,0,0)";
  heroVideo = openCase.querySelector("video[data-hero]");
  sceneSoundVideo = openCase.querySelector("video[data-scene-sound]");
  loadMedia(openCase);
  // Tocar el video de la escena activa/silencia su sonido (y lo desbloquea si el navegador lo frenó).
  if (sceneSoundVideo && !sceneSoundVideo.dataset.soundBound) {
    sceneSoundVideo.dataset.soundBound = "1";
    sceneSoundVideo.addEventListener("click", (e) => {
      e.stopPropagation();
      sceneSoundVideo.dataset.needsTap = "";
      sceneSoundVideo.muted = !sceneSoundVideo.muted;
      playVideo(sceneSoundVideo);
    });
  }
  // Tocar el video hero activa/silencia el sonido (y lo desbloquea si el navegador lo frenó).
  if (heroVideo) {
    const stage = heroVideo.closest(".case__media");
    if (stage && !stage.dataset.soundBound) {
      stage.dataset.soundBound = "1";
      stage.addEventListener("click", (e) => {
        e.stopPropagation();
        heroVideo.dataset.needsTap = "";
        heroVideo.muted = !heroVideo.muted;
        playVideo(heroVideo);
      });
    }
  }

  // Llevamos la fila al tope para que el pin arranque desde arriba.
  const y = window.scrollY + proj.getBoundingClientRect().top - navHeight();
  window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });

  requestAnimationFrame(() => { requestAnimationFrame(measureOpen); });
}

indexEl.querySelectorAll(".proj__row").forEach((row) => {
  row.addEventListener("click", () => openProject(row.closest(".proj")));
});
indexEl.querySelectorAll(".case__bar").forEach((bar) => {
  bar.addEventListener("click", () => closeProject());
});

window.addEventListener("scroll", updateTrack, { passive: true });
window.addEventListener("resize", measureOpen, { passive: true });
window.addEventListener("load", measureOpen);

/* ---------- Año del footer ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Navegación: la "g" abre/cierra el menú ---------- */
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const menuPanel = document.getElementById("menuPanel");

function updateNavState() {
  // La barra se mantiene siempre igual: "gularagency" centrado al scrollear/abrir un caso.
  if (window.scrollY > 10 || openProj) nav.setAttribute("data-scrolled", "");
  else nav.removeAttribute("data-scrolled");
}
window.addEventListener("scroll", updateNavState, { passive: true });

function setMenu(open) {
  menuPanel.toggleAttribute("data-open", open);
  menuPanel.setAttribute("aria-hidden", String(!open));
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}
menuBtn.addEventListener("click", () => setMenu(!menuPanel.hasAttribute("data-open")));
menuPanel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setMenu(false); if (openProj) closeProject(); } });

/* ---------- Hero a ancho completo (como el boceto) ---------- */
const heroTitle = document.querySelector(".hero__title");
/* Ajusta el título para que llene el ancho, SIN reflujo del hero visible.
   - Antes esto ponía el título real en 1000px para medir → reflujo gigante que, en el
     celular, con cada resize (la barra del navegador mueve el viewport) hacía saltar el
     scroll. Ahora medimos en un clon OCULTO fuera de flujo (position:fixed) y seteamos el
     tamaño real directo. Además solo recalculamos cuando cambia el ANCHO (ignoramos los
     resize de solo-alto). */
let heroLastW = -1;
let heroMeasurer = null;
function fitHero(force) {
  if (!heroTitle) return;
  const avail = heroTitle.clientWidth;           // ancho disponible (no depende del font-size)
  if (!avail) return;
  if (!force && avail === heroLastW) return;     // mismo ancho → no tocar nada (evita el salto)
  heroLastW = avail;
  if (!heroMeasurer) {
    heroMeasurer = heroTitle.cloneNode(true);
    heroMeasurer.removeAttribute("id");
    heroMeasurer.setAttribute("aria-hidden", "true");
    const sr = heroMeasurer.querySelector(".sr-only");
    if (sr) sr.remove();
    heroMeasurer.style.cssText =
      "position:fixed; left:-99999px; top:0; width:auto; max-width:none; " +
      "white-space:nowrap; visibility:hidden; pointer-events:none; margin:0; z-index:-1;";
    document.body.appendChild(heroMeasurer);     // fixed → no afecta el alto del documento
  }
  const BASE = 1000;
  heroMeasurer.style.fontSize = BASE + "px";
  const text = heroMeasurer.getBoundingClientRect().width;  // ancho natural del texto a BASE px
  if (text > 0) heroTitle.style.fontSize = (BASE * avail / text) * 0.995 + "px";
}
fitHero(true);
window.addEventListener("resize", () => fitHero(false), { passive: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitHero(true));
window.addEventListener("load", () => fitHero(true));

/* ---------- Reveals al entrar en viewport ---------- */
const revealIO = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); }
    }
  },
  { threshold: 0.18 }
);
document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

/* ---------- Formulario de contacto (provisorio: abre el correo) ---------- */
const CONTACT_EMAIL = "sin@gular.agency";
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();
    if (!nombre || !email || !mensaje) {
      note.textContent = "Completá todos los campos para enviar tu consulta.";
      note.dataset.state = "err";
      return;
    }
    const asunto = encodeURIComponent(`Consulta de ${nombre} · Gular`);
    const cuerpo = encodeURIComponent(`${mensaje}\n\n— ${nombre}\n${email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${asunto}&body=${cuerpo}`;
    note.textContent = "Abrimos tu correo con la consulta lista para enviar. ¡Gracias!";
    note.dataset.state = "ok";
    form.reset();
  });
}
