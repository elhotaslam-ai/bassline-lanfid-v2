"""Genera las paginas traducidas de la web a partir de las espanolas.

    python web/i18n/generar.py

Las paginas en espanol (web/*.html) son la fuente. Este script:

1. Recorre cada pagina y saca los "segmentos" traducibles: cada elemento con
   texto propio (un titulo, un parrafo, un boton...) y los atributos alt,
   aria-label, title, data-title y la descripcion de la pagina.
2. Escribe i18n/es.json con todos ellos ({id: texto}). El id es un hash del
   texto: si cambias una frase en espanol, cambia su id y el script avisa de
   que falta traducirla.
3. Para cada idioma (i18n/en.json, fr.json...) crea web/<idioma>/<pagina>.html
   con los textos traducidos, las rutas a css/fonts/img/js ajustadas y el
   selector de idioma apuntando a su sitio. Lo que no este traducido se queda
   en espanol.

Los <svg> de dentro de un texto se sustituyen por marcadores [[0]], [[1]]...
para que las traducciones no tengan que copiar los iconos. Solo usa la
libreria estandar de Python.
"""

import hashlib
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

WEB = Path(__file__).resolve().parent.parent
I18N = WEB / "i18n"
PAGINAS = ["index.html", "descargar.html", "rendimiento.html", "proceso.html", "privacidad.html"]
IDIOMAS = ["en", "fr", "de", "pt", "it"]

VACIOS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
NO_TRADUCIR = {"script", "style", "svg", "code", "noscript"}
ATRIBUTOS = ("alt", "aria-label", "title", "placeholder", "data-title")
RUTAS_LOCALES = re.compile(r"^(css|fonts|img|js)/")
LETRAS = re.compile(r"[A-Za-zÀ-ÿ]")


# --------------------------------------------------------------------------
# Arbol HTML minimo que se vuelve a escribir tal cual estaba
# --------------------------------------------------------------------------
class Nodo:
    def __init__(self, tag, attrs, crudo):
        self.tag, self.attrs, self.crudo = tag, attrs, crudo
        self.hijos, self.cierre, self.tocado = [], "", False

    def attr(self, nombre):
        for k, v in self.attrs:
            if k == nombre:
                return v
        return None

    def poner(self, nombre, valor):
        for i, (k, _) in enumerate(self.attrs):
            if k == nombre:
                if valor is None:
                    del self.attrs[i]
                else:
                    self.attrs[i] = (k, valor)
                self.tocado = True
                return
        if valor is not None:
            self.attrs.append((nombre, valor))
            self.tocado = True

    def inicio(self):
        if not self.tocado:
            return self.crudo
        partes = [f"<{self.tag}"]
        for k, v in self.attrs:
            partes.append(f" {k}" if v is None else f' {k}="{escapar_attr(v)}"')
        return "".join(partes) + (" />" if self.crudo.rstrip().endswith("/>") else ">")


class Texto:
    def __init__(self, crudo):
        self.crudo = crudo


def escapar_attr(v):
    return v.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")


class Lector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.raiz = Nodo("#doc", [], "")
        self.pila = [self.raiz]

    def handle_starttag(self, tag, attrs):
        n = Nodo(tag, list(attrs), self.get_starttag_text())
        self.pila[-1].hijos.append(n)
        if tag not in VACIOS:
            self.pila.append(n)

    def handle_startendtag(self, tag, attrs):
        self.pila[-1].hijos.append(Nodo(tag, list(attrs), self.get_starttag_text()))

    def handle_endtag(self, tag):
        for i in range(len(self.pila) - 1, 0, -1):
            if self.pila[i].tag == tag:
                self.pila[i].cierre = f"</{tag}>"
                del self.pila[i:]
                return

    def handle_data(self, d):
        self.pila[-1].hijos.append(Texto(d))

    def handle_entityref(self, n):
        self.pila[-1].hijos.append(Texto(f"&{n};"))

    def handle_charref(self, n):
        self.pila[-1].hijos.append(Texto(f"&#{n};"))

    def handle_comment(self, d):
        self.pila[-1].hijos.append(Texto(f"<!--{d}-->"))

    def handle_decl(self, d):
        self.pila[-1].hijos.append(Texto(f"<!{d}>"))

    def handle_pi(self, d):
        self.pila[-1].hijos.append(Texto(f"<?{d}>"))


def leer(ruta):
    lector = Lector()
    lector.feed(ruta.read_text(encoding="utf-8"))
    lector.close()
    return lector.raiz


def escribir(nodo):
    if isinstance(nodo, Texto):
        return nodo.crudo
    return nodo.inicio() + "".join(escribir(h) for h in nodo.hijos) + nodo.cierre


def interior(nodo):
    """HTML de dentro del nodo con los <svg> cambiados por marcadores."""
    svgs, partes = [], []
    for h in nodo.hijos:
        if isinstance(h, Nodo) and h.tag == "svg":
            partes.append(f"[[{len(svgs)}]]")
            svgs.append(escribir(h))
        else:
            partes.append(escribir(h))
    return normalizar("".join(partes)), svgs


def normalizar(s):
    return re.sub(r"\s+", " ", s).strip()


def ident(texto):
    return hashlib.sha1(texto.encode("utf-8")).hexdigest()[:10]


def tiene_texto_propio(nodo):
    return any(isinstance(h, Texto) and not h.crudo.startswith("<") and LETRAS.search(h.crudo) for h in nodo.hijos)


# --------------------------------------------------------------------------
# Recorrido: segmentos de texto y atributos
# --------------------------------------------------------------------------
def recorrer(nodo, visitar_texto, visitar_attr):
    for h in nodo.hijos:
        if not isinstance(h, Nodo):
            continue
        if h.attr("translate") == "no" or h.tag in NO_TRADUCIR:
            continue
        for a in ATRIBUTOS:
            v = h.attr(a)
            if v and LETRAS.search(v):
                visitar_attr(h, a, normalizar(v))
        if h.tag == "meta" and h.attr("name") == "description":
            visitar_attr(h, "content", normalizar(h.attr("content") or ""))
        if tiene_texto_propio(h):
            visitar_texto(h)
        else:
            recorrer(h, visitar_texto, visitar_attr)


def extraer():
    segmentos = {}
    for pagina in PAGINAS:
        arbol = leer(WEB / pagina)

        def texto(n):
            t, _ = interior(n)
            segmentos.setdefault(ident(t), t)

        def atributo(n, a, v):
            segmentos.setdefault(ident(v), v)

        recorrer(arbol, texto, atributo)
    (I18N / "es.json").write_text(json.dumps(segmentos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return segmentos


def traducir_pagina(pagina, idioma, dic, faltan, aviso_legal):
    arbol = leer(WEB / pagina)

    def poner_texto(n):
        t, svgs = interior(n)
        trad = dic.get(ident(t))
        if trad is None:
            faltan.add(ident(t))
            return
        for i, s in enumerate(svgs):
            trad = trad.replace(f"[[{i}]]", s)
        hijo = Lector()
        hijo.feed(trad)
        hijo.close()
        n.hijos = hijo.raiz.hijos

    def poner_attr(n, a, v):
        trad = dic.get(ident(v))
        if trad is None:
            faltan.add(ident(v))
        else:
            n.poner(a, trad)

    recorrer(arbol, poner_texto, poner_attr)
    pendiente = {"aviso": aviso_legal}

    def ajustar(n):
        for h in n.hijos:
            if not isinstance(h, Nodo):
                continue
            if h.tag == "html":
                h.poner("lang", idioma)
                h.poner("data-root", "../")
            for a in ("href", "src"):
                v = h.attr(a)
                if v and RUTAS_LOCALES.match(v):
                    h.poner(a, "../" + v)
            codigo = h.attr("data-lang")
            if h.tag == "a" and codigo:
                h.poner("href", f"../{pagina}" if codigo == "es" else f"../{codigo}/{pagina}")
                h.poner("aria-current", "true" if codigo == idioma else None)
            # Aviso en la pagina legal: manda la version en espanol
            if pagina == "privacidad.html" and "page-meta" in (h.attr("class") or "") and pendiente["aviso"]:
                pos = n.hijos.index(h)
                aviso = Lector()
                aviso.feed(f'\n        <div class="callout aviso-traduccion"><p>{pendiente["aviso"]}</p></div>')
                aviso.close()
                n.hijos[pos + 1:pos + 1] = aviso.raiz.hijos
                pendiente["aviso"] = None
            ajustar(h)

    ajustar(arbol)
    return escribir(arbol)


def main():
    segmentos = extraer()
    print(f"{len(segmentos)} segmentos en espanol -> i18n/es.json")
    codigo_salida = 0
    for idioma in IDIOMAS:
        ruta_dic = I18N / f"{idioma}.json"
        if not ruta_dic.exists():
            print(f"  {idioma}: sin diccionario, se salta")
            continue
        dic = json.loads(ruta_dic.read_text(encoding="utf-8"))
        # Segmentos que se quedan igual en todos los idiomas (nombres, versiones...)
        for k in json.loads((I18N / "iguales.json").read_text(encoding="utf-8")):
            if k in segmentos and k not in dic:
                dic[k] = segmentos[k]
        aviso = dic.get("_aviso_legal")
        faltan = set()
        (WEB / idioma).mkdir(exist_ok=True)
        for pagina in PAGINAS:
            html = traducir_pagina(pagina, idioma, dic, faltan, aviso)
            (WEB / idioma / pagina).write_text(html, encoding="utf-8", newline="\n")
        # Ids del diccionario que ya no existen en espanol (frases cambiadas)
        sobran = [k for k in dic if not k.startswith("_") and k not in segmentos]
        estado = "completo" if not faltan else f"faltan {len(faltan)}"
        print(f"  {idioma}: {len(PAGINAS)} paginas, {estado}" + (f", {len(sobran)} obsoletos" if sobran else ""))
        for k in sorted(faltan):
            print(f"      {k}: {segmentos.get(k, '?')[:90]}")
        if faltan:
            codigo_salida = 1
    sys.exit(codigo_salida)


if __name__ == "__main__":
    main()
