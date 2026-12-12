// Idioma automatico, sin guardar nada en el navegador.
//
// En la primera visita a una pagina en espanol, si el navegador prefiere un
// idioma que tenemos (antes que el espanol), se lleva a la version traducida.
// No se redirige si llegas desde otra pagina de esta web (por ejemplo, al
// elegir "Espanol" en el selector) ni si la URL lleva ?lang=es.
(function () {
  try {
    var html = document.documentElement;
    if ((html.lang || "es").slice(0, 2) !== "es") return;
    if (/[?&]lang=es(&|$)/.test(location.search)) return;
    if (document.referrer) {
      try { if (new URL(document.referrer).origin === location.origin) return; } catch (e) {}
    }
    var DISPONIBLES = ["en", "fr", "de", "pt", "it"];
    var preferidos = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < preferidos.length; i++) {
      var codigo = String(preferidos[i] || "").slice(0, 2).toLowerCase();
      if (codigo === "es") return;
      if (DISPONIBLES.indexOf(codigo) > -1) {
        var pagina = location.pathname.split("/").pop() || "index.html";
        location.replace(codigo + "/" + pagina + location.hash);
        return;
      }
    }
  } catch (e) { /* si algo falla, nos quedamos en espanol */ }
})();
