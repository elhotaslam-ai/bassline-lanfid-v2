// /api/download: cuenta una descarga y redirige al instalador.
//
// Vercel ejecuta este archivo como funcion serverless. Variables de entorno
// (Vercel > Settings > Environment Variables, entorno Production):
//
//   SUPABASE_URL                https://<proyecto>.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY   clave secreta de Supabase: la "service_role"
//                               (JWT, empieza por eyJ) o la nueva "secret"
//                               (empieza por sb_secret_). SOLO aqui, nunca en
//                               el navegador.
//   DOWNLOAD_URL                opcional: otro enlace al .msi. Si falta, se
//                               sirve /descargas/ de esta misma web
//
// Que se guarda: la fecha, el pais (cabecera de Vercel) y el sistema. Ni IP ni
// navegador. Cuenta clics, no instalaciones. La tabla se crea con
// supabase/descargas.sql.
//
// Lo importante: aunque Supabase falle o tarde, el usuario SIEMPRE se descarga
// el instalador. El resultado queda en la cabecera de respuesta X-Contador
// (ok, sin-variables, omitido, error-401...) y los errores, en los logs de Vercel.

const SISTEMAS = new Set(["windows"]);
const ESPERA_MAX_MS = 2500;
// Rastreadores y herramientas: no son personas descargando.
const BOTS = /bot|crawl|spider|slurp|preview|curl|wget|python-requests|httpclient|headless|lighthouse|monitor|facebookexternalhit/i;
// El instalador se sirve desde la propia web (web/descargas/). Al sacar una
// version nueva: copiar el .msi y su .sha256 ahi y cambiar este nombre.
const INSTALADOR = "/descargas/Bassline-0.0.1-x64.msi";

function esPeticionReal(req) {
  if (req.method !== "GET") return false; // HEAD y similares no son una descarga
  const proposito = `${req.headers["sec-purpose"] || ""} ${req.headers["purpose"] || ""}`;
  if (/prefetch|prerender/i.test(proposito)) return false;
  return !BOTS.test(req.headers["user-agent"] || "");
}

// Devuelve "ok", "sin-variables" o "error-<codigo>".
async function contar(pais, so) {
  // trim: al pegar una clave en Vercel es facil colar un espacio o un salto de linea
  const base = (process.env.SUPABASE_URL || "").trim().replace(/\/(rest\/v1)?\/?$/, "");
  const clave = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!base || !clave) {
    console.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en este despliegue");
    return "sin-variables";
  }
  const cabeceras = { apikey: clave, "Content-Type": "application/json", Prefer: "return=minimal" };
  // Las claves nuevas (sb_secret_...) no son JWT: solo van en apikey, Supabase
  // rechaza que se envien como Bearer.
  if (!clave.startsWith("sb_")) cabeceras.Authorization = `Bearer ${clave}`;

  const r = await fetch(`${base}/rest/v1/descargas`, {
    method: "POST",
    headers: cabeceras,
    body: JSON.stringify({ pais, so }),
    signal: AbortSignal.timeout(ESPERA_MAX_MS),
  });
  if (!r.ok) {
    const cuerpo = (await r.text().catch(() => "")).slice(0, 300);
    console.error(`Supabase respondio ${r.status}: ${cuerpo}`);
    return `error-${r.status}`;
  }
  return "ok";
}

module.exports = async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const so = (url.searchParams.get("so") || "windows").toLowerCase();
  const destino = process.env.DOWNLOAD_URL || INSTALADOR;

  let estado = "omitido";
  if (SISTEMAS.has(so) && esPeticionReal(req)) {
    const pais = String(req.headers["x-vercel-ip-country"] || "").slice(0, 2).toUpperCase() || null;
    try {
      estado = await contar(pais, so);
    } catch (e) {
      console.error("No se pudo contar la descarga:", e && e.message);
      estado = "error-red";
    }
  }

  // 302 y sin cache: cada clic debe pasar por aqui
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Contador", estado);
  res.setHeader("Location", destino);
  res.statusCode = 302;
  res.end();
};
