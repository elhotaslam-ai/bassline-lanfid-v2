// Bassline · landing
// 1. Galeria de escenas (datos -> tarjetas)
// 2. Scroll suave (Lenis) y enlaces internos
// 3. Aparicion al hacer scroll + contadores
// 4. Fondo WebGL del heroe (anillos que laten con un bombo sintetico)
// 5. Coreografia de titulos de seccion (capa fija, esquina derecha)
// 6. Regla de scroll a la derecha
//
// Los botones [data-download] todavia no hacen nada: cuando haya enlaces,
// basta con escuchar el clic aqui y redirigir segun data-download
// ("windows" | "macos" | "linux").

(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 960px)");

  /* ---------------------------------------------------------------
     1. Galeria
     --------------------------------------------------------------- */
  const ESCENAS = [
    { id: "ondas", nombre: "Ondas", desc: "Franjas que se cruzan y laten con los graves.", cat: "Resonancia", tags: ["Neón"] },
    { id: "tunel", nombre: "Túnel", desc: "Anillos que salen del centro con cada golpe de bombo.", cat: "Cinética", tags: ["Geométrico"] },
    { id: "rejilla", nombre: "Rejilla", desc: "Ecualizador de bloques: graves, medios y agudos.", cat: "Terreno", tags: ["Geométrico", "Neón"] },
    { id: "shatter-wave", nombre: "Shatter Wave", desc: "Cinta de obsidiana con neón sobre esquirlas rotas.", cat: "Obsidiana", tags: ["3D reactivo", "Oscuro"] },
    { id: "event-horizon", nombre: "Event Horizon", desc: "Anillos concéntricos de neón con humo que respira con los graves.", cat: "Portal", tags: ["Neón", "Oscuro"] },
    { id: "wave-grid", nombre: "Wave Grid", desc: "Llanura de rejilla de neón que ondula bajo un cielo oscuro.", cat: "Synthwave", tags: ["Neón", "Geométrico"] },
    { id: "glass-silk", nombre: "Glass Silk", desc: "Cintas de cristal líquido que fluyen sobre negro.", cat: "Líquido", tags: ["Calma", "Oscuro"] },
    { id: "glass-orbit", nombre: "Glass Orbit", desc: "Esfera de cristal con órbitas que crecen con los graves y se encogen con los agudos.", cat: "Órbita", tags: ["Neón", "Oscuro"] },
    { id: "neon-horizon", nombre: "Neon Horizon", desc: "Barras de ecualizador de neón sobre un suelo de cuadrícula en perspectiva.", cat: "Resonancia", tags: ["Neón", "Geométrico"] },
    { id: "silver-flow", nombre: "Silver Flow", desc: "Costillas de plata satinada que fluyen en diagonal y se pliegan en ondas.", cat: "Cinética", tags: ["Calma", "Líquido"] },
    { id: "wallpaper-1", nombre: "Wallpaper 1", desc: "Esfera de miles de pinchos que crecen con los graves sobre negro puro.", cat: "Esculturas", tags: ["Geométrico", "Oscuro"] },
    { id: "wallpaper-2", nombre: "Wallpaper 2", desc: "Paisaje de cubos con vetas de color y destellos blancos; la cámara avanza despacio.", cat: "Esculturas", tags: ["Geométrico", "Calma"] },
    { id: "mirror-dome", nombre: "Mirror Dome", desc: "Esfera de bloques extruidos que suben y brillan con ondas de anillos.", cat: "Esculturas", tags: ["Geométrico", "Neón", "Oscuro"] },
    { id: "hyperspace-tunnel", nombre: "Hyperspace Tunnel", desc: "Líneas de luz que vuelan desde un punto de fuga con estela y resplandor central.", cat: "Cinética", tags: ["Neón", "Oscuro"] },
    { id: "ink-water", nombre: "Ink Water", desc: "Tinta que florece bajo el agua en volutas lentas y manchas que nacen con cada golpe.", cat: "Líquido", tags: ["Calma", "Oscuro"] },
    { id: "glyph-rain", nombre: "Glyph Rain", desc: "Columnas de glifos abstractos que caen con un líder brillante y ráfagas con cada golpe.", cat: "Cinética", tags: ["Neón", "Geométrico", "Oscuro"] },
    { id: "ink-blob", nombre: "Ink Blob", desc: "Gota de tinta brillante con pinchos que crecen y se retuercen con el sonido.", cat: "Líquido", tags: ["Líquido", "Oscuro"] },
    { id: "violet-lines", nombre: "Violet Lines", desc: "Líneas de neón lisas en silencio que se levantan en colinas suaves con la música.", cat: "Resonancia", tags: ["Neón", "Calma", "Oscuro"] },
  ];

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
          <span class="hud">${esc(e.cat)}</span>
        </header>
        <div class="card-media">
          <img src="img/escenas/${e.id}.jpg" alt="Escena ${esc(e.nombre)} de Bassline" loading="lazy" width="320" height="180">
          <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div class="card-body">
          <h3>${dosTonos(e.nombre)}</h3>
          <p>${esc(e.desc)}</p>
          <ul class="pills">
            <li class="pill is-cat">Reactiva</li>
            ${e.tags.map((t) => `<li class="pill">${esc(t)}</li>`).join("")}
          </ul>
        </div>
      </article>`).join("") +
    `<div class="card-next" data-reveal>
        <p class="hud accent-hud">Próximamente</p>
        <h3>Más escenas en camino.</h3>
        <p>Cada escena es un shader que corre en tu gráfica. Estamos preparando más y cada una llega como actualización.</p>
        <button type="button" class="btn btn-primary" data-download="windows">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
          Descargar Bassline
        </button>
      </div>`;

  // En las subpaginas las escenas del pie apuntan a la portada
  const base = grid ? "" : "index.html";
  const pieEscenas = document.querySelector(".foot-scenes");
  if (pieEscenas) pieEscenas.innerHTML = ESCENAS
    .map((e) => `<li><a href="${base}#escena-${e.id}">${esc(e.nombre)}</a></li>`).join("");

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
    a.setAttribute("aria-label", "Ir a " + sec.dataset.title);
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
