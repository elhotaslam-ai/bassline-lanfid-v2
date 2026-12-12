// Bassline · landing
// 0. Idioma, textos y deteccion del sistema (Windows / Mac / Linux)
// 1. Galeria de escenas (datos -> tarjetas)
// 2. Scroll suave (Lenis) y enlaces internos
// 3. Aparicion al hacer scroll + contadores
// 4. Fondo WebGL del heroe (anillos que laten con un bombo sintetico)
// 5. Coreografia de titulos de seccion (capa fija, esquina derecha)
// 6. Regla de scroll a la derecha
// 7. Linea de tiempo (proceso.html)
//
// Las paginas traducidas (en/, fr/, de/, pt/, it/) las genera
// i18n/generar.py a partir de las espanolas; los textos que pinta este
// archivo estan aqui abajo, en TEXTOS.

(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 960px)");

  /* ---------------------------------------------------------------
     0. Idioma, textos y sistema
     --------------------------------------------------------------- */
  // Las paginas traducidas viven un nivel por debajo: data-root="../"
  const RAIZ = root.dataset.root || "";
  const IDIOMA = (root.lang || "es").slice(0, 2);

  // URL de cada instalador. Mientras sea null, el boton no hace nada.
  // Windows pasa por /api/download (web/api/download.js): cuenta la descarga y
  // redirige al .msi.
  // Abriendo el HTML con doble clic (file://) no hay servidor ni /api: se baja
  // el .msi directamente de la carpeta descargas/ y no se cuenta.
  const LOCAL = location.protocol === "file:";
  const DESCARGAS = {
    windows: LOCAL ? RAIZ + "descargas/Bassline-0.0.1-x64.msi" : "/api/download",
    macos: null,
    linux: null,
  };

  const TEXTOS = {
    es: {
      irA: "Ir a", alt: "Escena {n} de Bassline", reactiva: "Reactiva", pronto: "Próximamente",
      masTitulo: "Más escenas en camino.",
      masTexto: "Cada escena es un shader que corre en tu gráfica. Estamos preparando más y cada una llega como actualización.",
      descargarBassline: "Descargar Bassline",
      descargado: "Descargado",
      para: { windows: "Descargar para Windows", macos: "macOS: en versiones futuras", linux: "Linux: en versiones futuras" },
      detectado: "Detectado: {so}", movil: "Detectado: móvil o tablet",
      meta: { windows: "Windows 10 y 11 · Instalador MSI (64-bit) · Sin permisos de administrador", macos: "Por ahora solo Windows 10 y 11 · macOS llegará en versiones futuras", linux: "Por ahora solo Windows 10 y 11 · Linux llegará en versiones futuras" },
      cat: { resonance: "Resonancia", kinetic: "Cinética", terrain: "Terreno", portal: "Portal", synthwave: "Synthwave", liquid: "Líquido", orbit: "Órbita", sculptures: "Esculturas" },
      tag: { neon: "Neón", geometric: "Geométrico", dark: "Oscuro", calm: "Calma", liquid: "Líquido" },
      nombre: { ondas: "Ondas", tunel: "Túnel", rejilla: "Rejilla" },
      desc: {
        "ondas": "Franjas que se cruzan y laten con los graves.",
        "tunel": "Anillos que salen del centro con cada golpe de bombo.",
        "rejilla": "Ecualizador de bloques: graves, medios y agudos.",
        "event-horizon": "Anillos concéntricos de neón con humo que respira con los graves.",
        "wave-grid": "Llanura de rejilla de neón que ondula bajo un cielo oscuro.",
        "glass-silk": "Cintas de cristal líquido que fluyen sobre negro.",
        "glass-orbit": "Esfera de cristal con órbitas que crecen con los graves y se encogen con los agudos.",
        "neon-horizon": "Barras de ecualizador de neón sobre un suelo de cuadrícula en perspectiva.",
        "silver-flow": "Costillas de plata satinada que fluyen en diagonal y se pliegan en ondas.",
        "wallpaper-1": "Esfera de miles de pinchos que crecen con los graves sobre negro puro.",
        "wallpaper-2": "Paisaje de cubos con vetas de color y destellos blancos; la cámara avanza despacio.",
        "mirror-dome": "Esfera de bloques extruidos que suben y brillan con ondas de anillos.",
        "hyperspace-tunnel": "Líneas de luz que vuelan desde un punto de fuga con estela y resplandor central.",
        "ink-water": "Tinta que florece bajo el agua en volutas lentas y manchas que nacen con cada golpe.",
        "glyph-rain": "Columnas de glifos abstractos que caen con un líder brillante y ráfagas con cada golpe.",
        "ink-blob": "Gota de tinta brillante con pinchos que crecen y se retuercen con el sonido.",
        "violet-lines": "Líneas de neón lisas en silencio que se levantan en colinas suaves con la música.",
      },
    },
    en: {
      irA: "Go to", alt: "Bassline scene: {n}", reactiva: "Reactive", pronto: "Coming soon",
      masTitulo: "More scenes on the way.",
      masTexto: "Every scene is a shader running on your graphics card. We're making more, and each one arrives as an update.",
      descargarBassline: "Download Bassline",
      descargado: "Downloaded",
      para: { windows: "Download for Windows", macos: "macOS: in future versions", linux: "Linux: in future versions" },
      detectado: "Detected: {so}", movil: "Detected: phone or tablet",
      meta: { windows: "Windows 10 and 11 · MSI installer (64-bit) · No admin rights needed", macos: "Windows 10 and 11 only for now · macOS is coming in future versions", linux: "Windows 10 and 11 only for now · Linux is coming in future versions" },
      cat: { resonance: "Resonance", kinetic: "Kinetic", terrain: "Terrain", portal: "Portal", synthwave: "Synthwave", liquid: "Liquid", orbit: "Orbit", sculptures: "Sculptures" },
      tag: { neon: "Neon", geometric: "Geometric", dark: "Dark", calm: "Calm", liquid: "Liquid" },
      nombre: { ondas: "Waves", tunel: "Tunnel", rejilla: "Grid" },
      desc: {
        "ondas": "Crossing stripes that pulse with the bass.",
        "tunel": "Rings that burst from the center with every kick.",
        "rejilla": "Block equalizer: bass, mids and highs.",
        "event-horizon": "Concentric neon rings with smoke that breathes with the bass.",
        "wave-grid": "A neon grid plain rolling in waves under a dark sky.",
        "glass-silk": "Liquid glass ribbons flowing over black.",
        "glass-orbit": "A glass sphere with orbits that grow with the bass and shrink with the treble.",
        "neon-horizon": "Neon equalizer bars over a perspective grid floor.",
        "silver-flow": "Satin silver ribs flowing diagonally and folding into waves.",
        "wallpaper-1": "A sphere of thousands of spikes that grow with the bass, on pure black.",
        "wallpaper-2": "A cube landscape with colored veins and white sparkles; the camera glides slowly.",
        "mirror-dome": "A sphere of extruded blocks that rise and glow with rippling rings.",
        "hyperspace-tunnel": "Streaks of light flying from a vanishing point, with trails and a central glow.",
        "ink-water": "Ink blooming underwater in slow swirls, with blots born on every beat.",
        "glyph-rain": "Columns of abstract glyphs falling with a bright leader and bursts on every beat.",
        "ink-blob": "A glowing ink drop with spikes that grow and twist with the sound.",
        "violet-lines": "Neon lines, flat in silence, that rise into soft hills with the music.",
      },
    },
    fr: {
      irA: "Aller à", alt: "Scène {n} de Bassline", reactiva: "Réactive", pronto: "Bientôt",
      masTitulo: "D’autres scènes arrivent.",
      masTexto: "Chaque scène est un shader qui tourne sur votre carte graphique. Nous en préparons d’autres, et chacune arrive avec une mise à jour.",
      descargarBassline: "Télécharger Bassline",
      descargado: "Téléchargé",
      para: { windows: "Télécharger pour Windows", macos: "macOS : dans une future version", linux: "Linux : dans une future version" },
      detectado: "Détecté : {so}", movil: "Détecté : mobile ou tablette",
      meta: { windows: "Windows 10 et 11 · Installateur MSI (64 bits) · Sans droits d’administrateur", macos: "Pour l’instant, Windows 10 et 11 uniquement · macOS arrivera dans une future version", linux: "Pour l’instant, Windows 10 et 11 uniquement · Linux arrivera dans une future version" },
      cat: { resonance: "Résonance", kinetic: "Cinétique", terrain: "Terrain", portal: "Portail", synthwave: "Synthwave", liquid: "Liquide", orbit: "Orbite", sculptures: "Sculptures" },
      tag: { neon: "Néon", geometric: "Géométrique", dark: "Sombre", calm: "Calme", liquid: "Liquide" },
      nombre: { ondas: "Waves", tunel: "Tunnel", rejilla: "Grid" },
      desc: {
        "ondas": "Des bandes qui se croisent et battent avec les basses.",
        "tunel": "Des anneaux qui jaillissent du centre à chaque coup de grosse caisse.",
        "rejilla": "Égaliseur en blocs : basses, médiums et aigus.",
        "event-horizon": "Des anneaux néon concentriques et une fumée qui respire avec les basses.",
        "wave-grid": "Une plaine de grille néon qui ondule sous un ciel sombre.",
        "glass-silk": "Des rubans de verre liquide qui coulent sur fond noir.",
        "glass-orbit": "Une sphère de verre aux orbites qui grandissent avec les basses et rétrécissent avec les aigus.",
        "neon-horizon": "Des barres d’égaliseur néon sur un sol quadrillé en perspective.",
        "silver-flow": "Des nervures d’argent satiné qui coulent en diagonale et se plient en vagues.",
        "wallpaper-1": "Une sphère de milliers de pointes qui grandissent avec les basses, sur un noir pur.",
        "wallpaper-2": "Un paysage de cubes veiné de couleurs et d’éclats blancs ; la caméra avance lentement.",
        "mirror-dome": "Une sphère de blocs extrudés qui montent et brillent au rythme d’ondes d’anneaux.",
        "hyperspace-tunnel": "Des traits de lumière jaillissant d’un point de fuite, avec traînées et halo central.",
        "ink-water": "De l’encre qui fleurit sous l’eau en lentes volutes, avec des taches qui naissent à chaque battement.",
        "glyph-rain": "Des colonnes de glyphes abstraits qui tombent avec une tête lumineuse et des rafales à chaque battement.",
        "ink-blob": "Une goutte d’encre brillante hérissée de pointes qui grandissent et se tordent avec le son.",
        "violet-lines": "Des lignes néon, plates dans le silence, qui se soulèvent en douces collines avec la musique.",
      },
    },
    de: {
      irA: "Gehe zu", alt: "Bassline-Szene {n}", reactiva: "Reaktiv", pronto: "Demnächst",
      masTitulo: "Weitere Szenen sind unterwegs.",
      masTexto: "Jede Szene ist ein Shader, der auf deiner Grafikkarte läuft. Wir arbeiten an weiteren, und jede kommt als Update.",
      descargarBassline: "Bassline herunterladen",
      descargado: "Heruntergeladen",
      para: { windows: "Für Windows herunterladen", macos: "macOS: in künftigen Versionen", linux: "Linux: in künftigen Versionen" },
      detectado: "Erkannt: {so}", movil: "Erkannt: Handy oder Tablet",
      meta: { windows: "Windows 10 und 11 · MSI-Installer (64 Bit) · Ohne Administratorrechte", macos: "Vorerst nur Windows 10 und 11 · macOS kommt in künftigen Versionen", linux: "Vorerst nur Windows 10 und 11 · Linux kommt in künftigen Versionen" },
      cat: { resonance: "Resonanz", kinetic: "Kinetik", terrain: "Terrain", portal: "Portal", synthwave: "Synthwave", liquid: "Flüssig", orbit: "Orbit", sculptures: "Skulpturen" },
      tag: { neon: "Neon", geometric: "Geometrisch", dark: "Dunkel", calm: "Ruhig", liquid: "Flüssig" },
      nombre: { ondas: "Waves", tunel: "Tunnel", rejilla: "Grid" },
      desc: {
        "ondas": "Sich kreuzende Streifen, die mit dem Bass pulsieren.",
        "tunel": "Ringe, die bei jedem Kick aus der Mitte schießen.",
        "rejilla": "Block-Equalizer: Bässe, Mitten und Höhen.",
        "event-horizon": "Konzentrische Neonringe mit Rauch, der mit dem Bass atmet.",
        "wave-grid": "Eine Neon-Gitterebene, die unter dunklem Himmel wogt.",
        "glass-silk": "Bänder aus flüssigem Glas, die über Schwarz fließen.",
        "glass-orbit": "Eine Glaskugel mit Umlaufbahnen, die mit dem Bass wachsen und mit den Höhen schrumpfen.",
        "neon-horizon": "Neon-Equalizer-Balken über einem Gitterboden in Perspektive.",
        "silver-flow": "Satinierte Silberrippen, die diagonal fließen und sich zu Wellen falten.",
        "wallpaper-1": "Eine Kugel aus Tausenden Stacheln, die mit dem Bass wachsen, auf reinem Schwarz.",
        "wallpaper-2": "Eine Würfellandschaft mit farbigen Adern und weißem Funkeln; die Kamera gleitet langsam.",
        "mirror-dome": "Eine Kugel aus hervortretenden Blöcken, die sich mit Ringwellen heben und leuchten.",
        "hyperspace-tunnel": "Lichtstreifen, die aus einem Fluchtpunkt fliegen, mit Schweif und Leuchten in der Mitte.",
        "ink-water": "Tinte, die unter Wasser in langsamen Schwaden aufblüht, mit Flecken bei jedem Beat.",
        "glyph-rain": "Säulen abstrakter Glyphen, die mit hellem Kopf fallen, mit Schauern bei jedem Beat.",
        "ink-blob": "Ein leuchtender Tintentropfen mit Stacheln, die mit dem Klang wachsen und sich winden.",
        "violet-lines": "Neonlinien, glatt in der Stille, die sich mit der Musik zu sanften Hügeln heben.",
      },
    },
    pt: {
      irA: "Ir para", alt: "Cena {n} do Bassline", reactiva: "Reativa", pronto: "Em breve",
      masTitulo: "Mais cenas a caminho.",
      masTexto: "Cada cena é um shader que roda na sua placa de vídeo. Estamos preparando mais, e cada uma chega como atualização.",
      descargarBassline: "Baixar o Bassline",
      descargado: "Baixado",
      para: { windows: "Baixar para Windows", macos: "macOS: em versões futuras", linux: "Linux: em versões futuras" },
      detectado: "Detectado: {so}", movil: "Detectado: celular ou tablet",
      meta: { windows: "Windows 10 e 11 · Instalador MSI (64 bits) · Sem permissão de administrador", macos: "Por enquanto só Windows 10 e 11 · o macOS chegará em versões futuras", linux: "Por enquanto só Windows 10 e 11 · o Linux chegará em versões futuras" },
      cat: { resonance: "Ressonância", kinetic: "Cinética", terrain: "Terreno", portal: "Portal", synthwave: "Synthwave", liquid: "Líquido", orbit: "Órbita", sculptures: "Esculturas" },
      tag: { neon: "Neon", geometric: "Geométrico", dark: "Escuro", calm: "Calmo", liquid: "Líquido" },
      nombre: { ondas: "Waves", tunel: "Tunnel", rejilla: "Grid" },
      desc: {
        "ondas": "Faixas que se cruzam e pulsam com os graves.",
        "tunel": "Anéis que saem do centro a cada batida do bumbo.",
        "rejilla": "Equalizador de blocos: graves, médios e agudos.",
        "event-horizon": "Anéis concêntricos de neon com fumaça que respira com os graves.",
        "wave-grid": "Uma planície de grade neon que ondula sob um céu escuro.",
        "glass-silk": "Fitas de vidro líquido que fluem sobre o preto.",
        "glass-orbit": "Uma esfera de vidro com órbitas que crescem com os graves e encolhem com os agudos.",
        "neon-horizon": "Barras de equalizador neon sobre um piso quadriculado em perspectiva.",
        "silver-flow": "Costelas de prata acetinada que fluem na diagonal e se dobram em ondas.",
        "wallpaper-1": "Uma esfera de milhares de espinhos que crescem com os graves sobre preto puro.",
        "wallpaper-2": "Uma paisagem de cubos com veios coloridos e brilhos brancos; a câmera avança devagar.",
        "mirror-dome": "Uma esfera de blocos extrudados que sobem e brilham com ondas de anéis.",
        "hyperspace-tunnel": "Linhas de luz que voam de um ponto de fuga, com rastro e brilho central.",
        "ink-water": "Tinta que floresce debaixo d’água em volutas lentas, com manchas que nascem a cada batida.",
        "glyph-rain": "Colunas de glifos abstratos que caem com uma ponta brilhante e rajadas a cada batida.",
        "ink-blob": "Uma gota de tinta brilhante com espinhos que crescem e se retorcem com o som.",
        "violet-lines": "Linhas de neon, lisas no silêncio, que se erguem em colinas suaves com a música.",
      },
    },
    it: {
      irA: "Vai a", alt: "Scena {n} di Bassline", reactiva: "Reattiva", pronto: "Prossimamente",
      masTitulo: "Altre scene in arrivo.",
      masTexto: "Ogni scena è uno shader che gira sulla tua scheda grafica. Ne stiamo preparando altre e ognuna arriva come aggiornamento.",
      descargarBassline: "Scarica Bassline",
      descargado: "Scaricato",
      para: { windows: "Scarica per Windows", macos: "macOS: nelle prossime versioni", linux: "Linux: nelle prossime versioni" },
      detectado: "Rilevato: {so}", movil: "Rilevato: smartphone o tablet",
      meta: { windows: "Windows 10 e 11 · Installer MSI (64 bit) · Senza permessi di amministratore", macos: "Per ora solo Windows 10 e 11 · macOS arriverà nelle prossime versioni", linux: "Per ora solo Windows 10 e 11 · Linux arriverà nelle prossime versioni" },
      cat: { resonance: "Risonanza", kinetic: "Cinetica", terrain: "Terreno", portal: "Portale", synthwave: "Synthwave", liquid: "Liquido", orbit: "Orbita", sculptures: "Sculture" },
      tag: { neon: "Neon", geometric: "Geometrico", dark: "Scuro", calm: "Calmo", liquid: "Liquido" },
      nombre: { ondas: "Waves", tunel: "Tunnel", rejilla: "Grid" },
      desc: {
        "ondas": "Fasce che si incrociano e pulsano con i bassi.",
        "tunel": "Anelli che escono dal centro a ogni colpo di cassa.",
        "rejilla": "Equalizzatore a blocchi: bassi, medi e alti.",
        "event-horizon": "Anelli concentrici al neon con un fumo che respira con i bassi.",
        "wave-grid": "Una pianura a griglia al neon che ondeggia sotto un cielo scuro.",
        "glass-silk": "Nastri di vetro liquido che scorrono sul nero.",
        "glass-orbit": "Una sfera di vetro con orbite che crescono con i bassi e si restringono con gli alti.",
        "neon-horizon": "Barre di equalizzatore al neon su un pavimento a griglia in prospettiva.",
        "silver-flow": "Costole d’argento satinato che scorrono in diagonale e si piegano in onde.",
        "wallpaper-1": "Una sfera di migliaia di aculei che crescono con i bassi, su nero puro.",
        "wallpaper-2": "Un paesaggio di cubi con venature colorate e scintille bianche; la camera avanza piano.",
        "mirror-dome": "Una sfera di blocchi estrusi che salgono e brillano con onde di anelli.",
        "hyperspace-tunnel": "Scie di luce che volano da un punto di fuga, con strascico e bagliore centrale.",
        "ink-water": "Inchiostro che fiorisce sott’acqua in volute lente, con macchie che nascono a ogni battito.",
        "glyph-rain": "Colonne di glifi astratti che cadono con una testa luminosa e raffiche a ogni battito.",
        "ink-blob": "Una goccia d’inchiostro luminosa con aculei che crescono e si contorcono con il suono.",
        "violet-lines": "Linee al neon, piatte nel silenzio, che si sollevano in dolci colline con la musica.",
      },
    },
  };
  const T = TEXTOS[IDIOMA] || TEXTOS.es;

  // Que ordenador tiene quien visita: "windows" | "macos" | "linux" | "movil" | null
  function detectarSO() {
    const ua = navigator.userAgent || "";
    const uad = navigator.userAgentData;
    const plataforma = (uad && uad.platform) || navigator.platform || "";
    if ((uad && uad.mobile) || /android|iphone|ipad|ipod/i.test(ua)) return "movil";
    if (/win/i.test(plataforma) || /windows/i.test(ua)) return "windows";
    // Los iPad recientes dicen ser un Mac: los delata la pantalla tactil
    if (/mac/i.test(plataforma) || /mac os x/i.test(ua)) return navigator.maxTouchPoints > 1 ? "movil" : "macos";
    if (/linux|x11|cros/i.test(plataforma + " " + ua)) return "linux";
    return null;
  }
  const SO = detectarSO();
  const NOMBRE_SO = { windows: "Windows", macos: "Mac", linux: "Linux" };

  function aplicarSistema() {
    const conocido = SO && SO !== "movil";
    // Botones principales: "Descargar para <tu sistema>"
    document.querySelectorAll("[data-dl-auto]").forEach((el) => {
      if (!conocido) return;
      const etiqueta = el.querySelector("[data-dl-label]") || el;
      etiqueta.textContent = T.para[SO];
      if (el.hasAttribute("data-download")) el.dataset.download = SO;
      // macOS y Linux aun no tienen instalador: el boton se queda desactivado
      if (SO !== "windows") el.disabled = true;
    });
    document.querySelectorAll("[data-dl-meta]").forEach((el) => { if (conocido) el.textContent = T.meta[SO]; });
    document.querySelectorAll("[data-so-nombre]").forEach((el) => { if (conocido) el.textContent = NOMBRE_SO[SO] + "."; });
    document.querySelectorAll("[data-so-texto]").forEach((el) => {
      if (conocido) el.textContent = T.detectado.replace("{so}", NOMBRE_SO[SO]);
      else if (SO === "movil") el.textContent = T.movil;
    });
    // Tarjetas por sistema: se resalta la tuya
    document.querySelectorAll("[data-dl-os]").forEach((el) => el.classList.toggle("is-detected", el.dataset.dlOs === SO));
    document.querySelectorAll("[data-movil]").forEach((el) => { el.hidden = SO !== "movil"; });
  }

  // Botones de descarga reales (centro de descargas): solo actuan si hay URL.
  // En Windows antes sale el aviso de SmartScreen, que no se puede cerrar
  // hasta haberlo leido entero (bajar hasta el final del texto).
  const avisoSS = document.getElementById("smartscreen");
  let pendiente = null;
  let abrirAviso = null;
  // Tras descargar, los botones se rellenan de azul y quedan bloqueados para
  // evitar el doble clic (y una descarga contada dos veces). Solo en memoria:
  // al recargar la pagina vuelven a estar como al principio.
  let yaDescargado = false;
  const CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  function marcarDescargado(botones) {
    botones.forEach((b) => {
      b.disabled = true;
      b.classList.add("is-descargado");
      b.innerHTML = `${CHECK} ${T.descargado}`;
    });
  }

  function descargar(so) {
    const url = DESCARGAS[so];
    if (!url || yaDescargado) return;
    yaDescargado = true;
    marcarDescargado(document.querySelectorAll('button[data-download="' + so + '"]'));
    // Enlace oculto con "download": el archivo se baja sin salir de la pagina
    const a = document.createElement("a");
    a.href = url;
    a.download = "";
    a.hidden = true;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-download]");
    if (!b || yaDescargado) return;
    if (b.dataset.download === "windows" && abrirAviso) {
      pendiente = b.dataset.download;
      abrirAviso();
    } else descargar(b.dataset.download);
  });

  if (avisoSS) {
    const cuerpo = avisoSS.querySelector(".aviso-ss-body");
    const barra = avisoSS.querySelector(".aviso-ss-prog i");
    const pct = avisoSS.querySelector(".aviso-ss-pct");
    const ok = avisoSS.querySelector("[data-ss-ok]");
    const falta = avisoSS.querySelector("[data-ss-falta]");
    const listo = avisoSS.querySelector("[data-ss-listo]");
    const pista = avisoSS.querySelector("[data-ss-pista]");
    let leido = false;

    // La pista "Desliza hasta el final" tambien es un boton: baja hasta el final
    pista.addEventListener("click", () => {
      if (leido) return;
      cuerpo.scrollTo({ top: cuerpo.scrollHeight, behavior: "smooth" });
    });

    const medir = () => {
      const max = cuerpo.scrollHeight - cuerpo.clientHeight;
      // A 4 px del final ya cuenta como leido: se muestra 100%
      const p = max - cuerpo.scrollTop <= 4 ? 1 : Math.min(1, cuerpo.scrollTop / max);
      barra.style.width = (p * 100).toFixed(1) + "%";
      pct.textContent = Math.round(p * 100) + "%";
      if (!leido && max - cuerpo.scrollTop <= 4) {
        leido = true;
        avisoSS.classList.add("is-leido");
        ok.disabled = false;
        pista.disabled = true;
        falta.hidden = true;
        listo.hidden = false;
      }
    };

    // Solo se usa si el navegador sabe abrir <dialog>; si no, descarga directa
    if (avisoSS.showModal) abrirAviso = () => {
      cuerpo.scrollTop = 0;
      avisoSS.showModal();
      root.classList.add("ss-abierto");
      if (lenis) lenis.stop(); // se abre con un clic, cuando lenis ya existe
      cuerpo.focus({ preventScroll: true });
      medir();
    };

    cuerpo.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", () => { if (avisoSS.open) medir(); });
    // Esc no cierra hasta que se ha leido
    avisoSS.addEventListener("cancel", (ev) => { if (!leido) ev.preventDefault(); });
    // Devuelve el scroll a la pagina. Se llama al cerrar con el boton y tambien
    // con el evento "close" (Esc una vez leido), que puede llegar con retraso.
    const soltar = () => {
      root.classList.remove("ss-abierto");
      if (lenis) lenis.start();
    };
    avisoSS.addEventListener("close", soltar);
    ok.addEventListener("click", () => {
      if (!leido || yaDescargado) return;
      // La descarga sale ya; el aviso se cierra cuando acaba el relleno azul
      if (pendiente) descargar(pendiente);
      pendiente = null;
      marcarDescargado([ok]);
      setTimeout(() => { if (avisoSS.open) avisoSS.close(); soltar(); }, 900);
    });
  }

  /* ---------------------------------------------------------------
     1. Galeria
     --------------------------------------------------------------- */
  const ESCENAS = [
    { id: "ondas", nombre: "Ondas", cat: "resonance", tags: ["neon"] },
    { id: "tunel", nombre: "Túnel", cat: "kinetic", tags: ["geometric"] },
    { id: "rejilla", nombre: "Rejilla", cat: "terrain", tags: ["geometric", "neon"] },
    { id: "event-horizon", nombre: "Event Horizon", cat: "portal", tags: ["neon", "dark"] },
    { id: "wave-grid", nombre: "Wave Grid", cat: "synthwave", tags: ["neon", "geometric"] },
    { id: "glass-silk", nombre: "Glass Silk", cat: "liquid", tags: ["calm", "dark"] },
    { id: "glass-orbit", nombre: "Glass Orbit", cat: "orbit", tags: ["neon", "dark"] },
    { id: "neon-horizon", nombre: "Neon Horizon", cat: "resonance", tags: ["neon", "geometric"] },
    { id: "silver-flow", nombre: "Silver Flow", cat: "kinetic", tags: ["calm", "liquid"] },
    { id: "wallpaper-1", nombre: "Spectrum World", cat: "sculptures", tags: ["geometric", "dark"] },
    { id: "wallpaper-2", nombre: "Glitter Tide", cat: "sculptures", tags: ["geometric", "calm"] },
    { id: "mirror-dome", nombre: "Mirror Dome", cat: "sculptures", tags: ["geometric", "neon", "dark"] },
    { id: "hyperspace-tunnel", nombre: "Hyperspace Tunnel", cat: "kinetic", tags: ["neon", "dark"] },
    { id: "ink-water", nombre: "Ink Water", cat: "liquid", tags: ["calm", "dark"] },
    { id: "glyph-rain", nombre: "Glyph Rain", cat: "kinetic", tags: ["neon", "geometric", "dark"] },
    { id: "ink-blob", nombre: "Ink Blob", cat: "liquid", tags: ["liquid", "dark"] },
    { id: "violet-lines", nombre: "Sound Lines", cat: "resonance", tags: ["neon", "calm", "dark"] },
  ].map((e) => ({ ...e, nombre: T.nombre[e.id] || e.nombre, desc: T.desc[e.id] }));

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // "Glass Orbit" -> "Glass <em>Orbit</em>" (segunda palabra en el acento)
  const dosTonos = (n) => {
    const i = n.indexOf(" ");
    return i < 0 ? esc(n) : `${esc(n.slice(0, i))} <em>${esc(n.slice(i + 1))}</em>`;
  };

  const grid = document.querySelector(".cards");
  if (grid) grid.innerHTML =
    ESCENAS.map((e, i) => `
      <article class="card" id="escena-${e.id}" data-reveal>
        <header class="card-top">
          <span class="num">${String(i + 1).padStart(2, "0")}</span>
          <span class="hud">${esc(T.cat[e.cat])}</span>
        </header>
        <div class="card-media">
          <img src="${RAIZ}img/escenas/${e.id}.jpg" alt="${esc(T.alt.replace("{n}", e.nombre))}" loading="lazy" width="320" height="180">
          <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div class="card-body">
          <h3>${dosTonos(e.nombre)}</h3>
          <p>${esc(e.desc)}</p>
          <ul class="pills">
            <li class="pill is-cat">${esc(T.reactiva)}</li>
            ${e.tags.map((t) => `<li class="pill">${esc(T.tag[t])}</li>`).join("")}
          </ul>
        </div>
      </article>`).join("") +
    `<div class="card-next" data-reveal>
        <p class="hud accent-hud">${esc(T.pronto)}</p>
        <h3>${esc(T.masTitulo)}</h3>
        <p>${esc(T.masTexto)}</p>
        <a class="btn btn-primary" href="descargar.html">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
          ${esc(T.descargarBassline)}
        </a>
      </div>`;

  // En las subpaginas las escenas del pie apuntan a la portada
  const base = grid ? "" : "index.html";
  const pieEscenas = document.querySelector(".foot-scenes");
  if (pieEscenas) pieEscenas.innerHTML = ESCENAS
    .map((e) => `<li><a href="${base}#escena-${e.id}">${esc(e.nombre)}</a></li>`).join("");

  aplicarSistema();

  /* ---------------------------------------------------------------
     2. Scroll suave
     --------------------------------------------------------------- */
  const lenis = window.Lenis && !reduceMotion ? new window.Lenis({ lerp: 0.11, smoothWheel: true }) : null;
  const navH = () => parseFloat(getComputedStyle(root).getPropertyValue("--nav-h")) || 52;

  function irA(y, inmediato) {
    if (lenis) lenis.scrollTo(y, inmediato ? { immediate: true, force: true } : { duration: 1.2, force: true });
    else window.scrollTo({ top: y, behavior: inmediato || reduceMotion ? "auto" : "smooth" });
  }

  document.addEventListener("click", (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const destino = id ? document.getElementById(id) : null;
    if (!destino) return;
    ev.preventDefault();
    const y = id === "inicio" ? 0 : destino.getBoundingClientRect().top + scrollY - navH();
    irA(y, false);
    history.replaceState(null, "", "#" + id);
  });

  /* ---------------------------------------------------------------
     3. Aparicion + contadores
     --------------------------------------------------------------- */
  const reveals = [...document.querySelectorAll("[data-reveal]")];
  reveals.forEach((el) => {
    const hermanos = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
    el.style.setProperty("--d", Math.min(hermanos.indexOf(el) * 0.07, 0.42) + "s");
  });

  function contar(el) {
    const fin = Number(el.dataset.count);
    if (reduceMotion || !fin) return;
    const t0 = performance.now();
    const paso = (t) => {
      const p = Math.min((t - t0) / 1300, 1);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      e.target.querySelectorAll("[data-count]").forEach(contar);
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  reveals.forEach((el) => io.observe(el));

  /* ---------------------------------------------------------------
     4. Fondo WebGL del heroe
     --------------------------------------------------------------- */
  const hero = document.querySelector(".hero");
  const flotantes = hero && hero.querySelector(".hero-float");
  const raton = { x: 0, y: 0, sx: 0, sy: 0 };
  if (hero) hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    raton.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    raton.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (flotantes) {
      flotantes.style.setProperty("--mx", raton.x.toFixed(3));
      flotantes.style.setProperty("--my", raton.y.toFixed(3));
    }
  });

  const gl3d = (() => {
    const canvas = hero && hero.querySelector(".hero-gl");
    if (!canvas) return null;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return null;

    const VS = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
    const FS = `
      precision highp float;
      uniform vec2 u_res; uniform float u_t; uniform float u_k; uniform float u_h; uniform vec2 u_m;
      const vec3 BG = vec3(0.0745, 0.0745, 0.129);
      const vec3 AC = vec3(0.2745, 0.941, 0.824);
      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
        uv -= u_m * 0.025;
        float d = length(uv);
        float a = atan(uv.y, uv.x) / 6.28318 + 0.5;
        vec3 col = BG;
        // Arcos orbitales que giran a distintas velocidades
        for (int i = 0; i < 9; i++) {
          float fi = float(i);
          float rad = 0.31 + fi * 0.085 + u_k * 0.022 * (1.0 - fi / 9.0);
          float dir = mod(fi, 2.0) < 1.0 ? 1.0 : -1.0;
          float seg = fract(a + u_t * dir * (0.010 + 0.005 * fi) + fi * 0.618);
          float len = 0.22 + 0.22 * fract(fi * 0.37);
          float arc = smoothstep(0.0, 0.04, seg) * smoothstep(len, len - 0.09, seg);
          float dist = abs(d - rad);
          float core = smoothstep(0.0024, 0.0, dist);
          float glow = 0.0015 / (dist + 0.004);
          vec3 tint = mix(AC, vec3(0.86, 1.0, 0.97), fract(fi * 0.53));
          float energy = 0.30 + 0.95 * u_k * (1.0 - fi / 11.0) + 0.35 * u_h * (fi / 9.0);
          col += tint * arc * (core * 0.85 + glow * 0.32) * energy;
        }
        // Anillo central (el circulo del logo) que respira con el bombo
        float ring = abs(d - (0.205 + u_k * 0.014));
        col += AC * (0.0011 / (ring + 0.003)) * (0.18 + 0.45 * u_k);
        // La onda del logo, muy tenue, cruzando el centro
        float x = uv.x;
        float wave = sin(x * 7.0 - u_t * 1.6) * 0.05 * (0.5 + u_k) * exp(-x * x * 1.6);
        float wl = abs(uv.y - wave);
        col += AC * (0.0008 / (wl + 0.002)) * exp(-x * x * 1.4) * 0.22;
        // Vineta y grano
        col = mix(BG, col, smoothstep(1.3, 0.12, d));
        float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + u_t) * 43758.5453);
        col += (n - 0.5) * 0.014;
        gl_FragColor = vec4(col, 1.0);
      }`;

    const sh = (tipo, src) => {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = {};
    ["u_res", "u_t", "u_k", "u_h", "u_m"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

    function ajustar() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    }

    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);

    return function pintar(t) {
      if (!visible) return;
      ajustar();
      const s = reduceMotion ? 4 : t / 1000;
      // Bombo sintetico a 118 BPM y un charles en los contratiempos
      const fase = (s * 118) / 60;
      const k = reduceMotion ? 0.3 : Math.exp(-(fase % 1) * 5.5) * (Math.floor(fase) % 4 === 3 ? 0.7 : 1);
      const h = reduceMotion ? 0.2 : Math.exp(-((fase + 0.5) % 1) * 9) * 0.8;
      raton.sx += (raton.x - raton.sx) * 0.05;
      raton.sy += (raton.y - raton.sy) * 0.05;
      gl.uniform2f(U.u_res, canvas.width, canvas.height);
      gl.uniform1f(U.u_t, s);
      gl.uniform1f(U.u_k, k);
      gl.uniform1f(U.u_h, h);
      gl.uniform2f(U.u_m, raton.sx, -raton.sy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  })();

  /* ---------------------------------------------------------------
     5. Coreografia de titulos
     --------------------------------------------------------------- */
  const capa = document.querySelector(".choreo");
  const velo = document.querySelector(".choreo-veil");
  const hueco = document.querySelector(".wordmark");
  const secciones = [...document.querySelectorAll("[data-choreo]")];
  // Capa propia (por encima de la regla) para los rotulos verticales que
  // suben por la regla pegados al borde de su seccion.
  const capaRegla = document.createElement("div");
  capaRegla.className = "choreo-rail";
  capaRegla.setAttribute("aria-hidden", "true");
  const marca = document.createElement("div");
  marca.className = "ct-mark";
  capaRegla.appendChild(marca);
  document.body.appendChild(capaRegla);

  const titulos = secciones.map((sec, i) => {
    const a = document.createElement("a");
    a.className = "ct";
    a.href = "#" + sec.id;
    a.textContent = sec.dataset.title;
    a.setAttribute("aria-label", T.irA + " " + sec.dataset.title);
    a.style.opacity = "0";
    capa.appendChild(a);

    const v = document.createElement("a");
    v.className = "ct-v";
    v.href = "#" + sec.id;
    v.tabIndex = -1;
    v.innerHTML = `<span class="ct-v-t">${esc(sec.dataset.title)}</span><span class="ct-v-n">${String(i).padStart(2, "0")}</span>`;
    capaRegla.appendChild(v);

    return { sec, el: a, v, w: 0, h: 0, vw: 0, vh: 0, cur: null, vop: 0, letras: 0, pegado: false };
  });
  velo.style.transition = "opacity .5s";

  const RULER = 60, PEQ = 0.38, MARGEN = 26;
  let medido = false;
  function medir() {
    titulos.forEach((t) => {
      t.el.style.transform = "none";
      t.w = t.el.offsetWidth;
      t.h = t.el.offsetHeight;
      t.v.style.transform = "none";
      t.vw = t.v.offsetWidth;
      t.vh = t.v.offsetHeight;
      t.cur = null;
    });
    medido = true;
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(medir);
  addEventListener("resize", () => medido && medir());

  // Solo se resaltan al hacer scroll los enlaces a secciones de esta misma pagina
  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  let activoPrevio = -1;

  function coreografia(dt) {
    const H = innerHeight, W = innerWidth;
    const rects = secciones.map((s) => s.getBoundingClientRect());
    let activo = 0;
    for (let i = 1; i < rects.length; i++) if (rects[i].top <= H * 0.24) activo = i;
    // Al final de la pagina la ultima seccion manda aunque no llegue arriba
    if (scrollY + H >= document.documentElement.scrollHeight - 4) activo = rects.length - 1;

    if (activo !== activoPrevio) {
      activoPrevio = activo;
      const id = secciones[activo].id === "galeria" ? "escenas" : secciones[activo].id;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + id));
    }

    const on = desktop.matches && medido;
    root.classList.toggle("choreo-on", on);
    capaRegla.style.display = on ? "" : "none";
    if (!on) return;

    const TOP = navH() + 22;
    const DER = W - RULER - MARGEN;
    const LINEA = titulos[0].h * PEQ + 7;
    // Solo la portada tiene wordmark gigante en el heroe
    const slot = hueco ? hueco.getBoundingClientRect() : null;
    const enHueco = !!slot && activo === 0 && slot.top > navH() + 12;
    velo.style.opacity = enHueco ? "0" : "1";

    // Quien esta entrando (titulo vertical que sube pegado al borde de su seccion)
    let entrando = -1;
    for (let i = activo + 1; i < rects.length; i++) {
      if (rects[i].top < H * 0.9 && rects[i].top > H * 0.24) { entrando = i; break; }
    }
    const futuros = [];
    for (let i = activo + 1; i < rects.length; i++) if (i !== entrando) futuros.push(i);

    const k = reduceMotion ? 1 : 1 - Math.exp(-dt * 9);
    const kRapido = reduceMotion ? 1 : 1 - Math.exp(-dt * 14);
    const LIMITE_ALTO = H * 0.24, LIMITE_BAJO = H * 0.9;

    // Linea de acento en la regla: marca el borde superior de la seccion que entra
    if (entrando >= 0) {
      marca.style.transform = `translate3d(0, ${rects[entrando].top.toFixed(2)}px, 0)`;
    }
    const opMarca = entrando >= 0 ? 1 : 0;
    marca.style.opacity = (parseFloat(marca.style.opacity || "0") + (opMarca - parseFloat(marca.style.opacity || "0")) * kRapido).toFixed(3);

    titulos.forEach((t, i) => {
      let x, y, s, r = 0, peq = false, op = 1;

      // --- Rotulo vertical dentro de la regla ---
      // Va clavado al borde de su seccion (sin retraso), centrado en la regla,
      // leyendose de abajo arriba. Las letras aparecen segun sube la seccion.
      const vObjetivo = i === entrando ? 1 : 0;
      if (i === entrando) {
        const top = rects[i].top;
        const anclaX = W - RULER / 2 - t.vh / 2;
        t.v.style.transform = `translate3d(${(anclaX - t.vw).toFixed(2)}px, ${(top + 1).toFixed(2)}px, 0) rotate(-90deg)`;
        // 0 al asomar por abajo, 1 a mitad de camino: el texto se "escribe" hacia arriba
        const e = Math.min(1, Math.max(0, (LIMITE_BAJO - top) / ((LIMITE_BAJO - LIMITE_ALTO) * 0.5)));
        t.letras += (e - t.letras) * kRapido;
      }
      t.vop += (vObjetivo - t.vop) * (vObjetivo ? kRapido : k * 1.4);
      t.v.style.opacity = t.vop.toFixed(3);
      // Se revela desde la linea de la seccion hacia abajo: primero el numero,
      // luego las letras se "desenrollan" (en coordenadas del texto, de derecha a izquierda).
      t.v.style.clipPath = `inset(0 0 0 ${((1 - t.letras) * 100).toFixed(2)}%)`;
      t.v.style.pointerEvents = t.vop > 0.5 ? "auto" : "none";
      if (vObjetivo === 0 && t.vop < 0.01) t.letras = 0;

      if (i === 0 && enHueco) {
        s = slot.width / t.w;
        x = slot.right - t.w;
        y = slot.top + slot.height / 2 - (t.h * s) / 2;
      } else if (i < activo) {
        s = PEQ; peq = true;
        x = DER - t.w; y = TOP + i * LINEA;
      } else if (i === activo) {
        s = 1;
        x = DER - t.w; y = TOP + activo * LINEA + 3;
      } else if (i === entrando) {
        // El titulo horizontal espera invisible a la altura del rotulo: cuando
        // la seccion se activa, sube desde ahi hasta su sitio con un fundido.
        s = 0.62; peq = true;
        x = DER - t.w;
        y = Math.max(rects[i].top, TOP + (activo + 1) * LINEA + 24);
        op = 0;
      } else {
        const j = futuros.indexOf(i);
        s = PEQ; peq = true;
        x = DER - t.w;
        y = H - MARGEN - (futuros.length - j) * LINEA;
      }

      if (!t.cur) t.cur = { x, y, s, r, op };
      // El wordmark va clavado a su hueco mientras estamos en el heroe
      const kk = i === 0 && enHueco && t.pegado ? 1 : k;
      const c = t.cur;
      c.x += (x - c.x) * kk; c.y += (y - c.y) * kk; c.s += (s - c.s) * kk;
      c.r += (r - c.r) * kk; c.op += (op - c.op) * kk;
      if (i === 0) {
        if (!enHueco) t.pegado = false;
        else if (Math.abs(c.y - y) < 1 && Math.abs(c.s - s) < 0.01) t.pegado = true;
      }
      t.el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.r.toFixed(2)}deg) scale(${c.s.toFixed(4)})`;
      t.el.style.opacity = c.op.toFixed(3);
      t.el.style.pointerEvents = c.op > 0.5 ? "auto" : "none";
      t.el.classList.toggle("is-small", peq);
    });
  }

  /* ---------------------------------------------------------------
     6. Regla de scroll
     --------------------------------------------------------------- */
  const regla = document.querySelector(".ruler");
  const marcas = regla.querySelector(".ruler-ticks");
  const ahora = regla.querySelector(".ruler-now");
  const flotante = regla.querySelector(".ruler-hover");
  marcas.innerHTML = Array.from({ length: 101 }, (_, p) => {
    const cls = p % 10 === 0 ? "m10" : p % 5 === 0 ? "m5" : "";
    const etiqueta = p % 10 === 0 ? `<b style="top:${p}%">${p}</b>` : "";
    return `<i class="${cls}" style="top:${p}%"></i>${etiqueta}`;
  }).join("");

  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
  const posRegla = (p) => `calc(10px + (100% - 20px) * ${p.toFixed(4)})`;
  const pDesdeY = (clientY) => {
    const r = marcas.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientY - r.top) / r.height));
  };

  let arrastrando = false, movido = false;
  regla.addEventListener("pointerdown", (e) => {
    arrastrando = true; movido = false;
    regla.setPointerCapture(e.pointerId);
    regla.classList.add("is-dragging");
  });
  regla.addEventListener("pointermove", (e) => {
    const p = pDesdeY(e.clientY);
    flotante.style.top = posRegla(p);
    flotante.firstElementChild.textContent = Math.round(p * 100);
    if (arrastrando) { movido = true; irA(p * maxScroll(), true); }
  });
  const soltar = (e) => {
    if (!arrastrando) return;
    arrastrando = false;
    regla.classList.remove("is-dragging");
    if (!movido) irA(pDesdeY(e.clientY) * maxScroll(), false);
  };
  regla.addEventListener("pointerup", soltar);
  regla.addEventListener("pointercancel", soltar);

  function actualizarRegla() {
    const p = Math.min(1, Math.max(0, scrollY / Math.max(1, maxScroll())));
    ahora.style.top = posRegla(p);
    ahora.firstElementChild.textContent = Math.round(p * 100);
    regla.setAttribute("aria-valuenow", Math.round(p * 100));
  }

  /* ---------------------------------------------------------------
     7. Linea de tiempo (proceso.html)
     El carril se rellena hasta la mitad de la pantalla y cada hito se
     enciende cuando su nodo cruza esa linea.
     --------------------------------------------------------------- */
  const tl = document.querySelector(".tl-wrap");
  const tlRelleno = tl && tl.querySelector(".tl-fill");
  const tlHitos = tl ? [...tl.querySelectorAll(".tl-item")] : [];
  function lineaTiempo() {
    if (!tl) return;
    const corte = innerHeight * 0.55;
    const r = tl.getBoundingClientRect();
    tlRelleno.style.height = Math.min(r.height, Math.max(0, corte - r.top)).toFixed(1) + "px";
    tlHitos.forEach((h) => {
      const nodo = h.querySelector(".tl-node").getBoundingClientRect();
      h.classList.toggle("is-lit", nodo.top + nodo.height / 2 < corte);
    });
  }

  /* ---------------------------------------------------------------
     Bucle principal
     --------------------------------------------------------------- */
  let previo = performance.now();
  function frame(t) {
    const dt = Math.min((t - previo) / 1000, 0.1);
    previo = t;
    if (lenis) lenis.raf(t);
    if (gl3d) gl3d(t);
    coreografia(dt);
    actualizarRegla();
    lineaTiempo();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
