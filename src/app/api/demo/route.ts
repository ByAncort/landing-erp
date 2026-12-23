import { z } from "zod";
import { solicitudDemoSchema } from "@/lib/demo-schema";
import { ERP_API_URL } from "@/lib/planes";

const MAX_BYTES = 10_000;

/**
 * Recibe las solicitudes de demo y las registra en el ERP, donde quedan en Plataforma >
 * Solicitudes de demo. Si el ERP no las guarda, el formulario muestra el error.
 */
export async function POST(request: Request) {
  // Exigir JSON obliga al navegador a pedir permiso (CORS) antes de enviar desde otro sitio, y aquí no
  // se concede: así una página ajena no puede usar a sus visitas para mandar solicitudes.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ ok: false, error: "Solicitud inválida" }, { status: 415 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) {
    return Response.json({ ok: false, error: "Solicitud inválida" }, { status: 413 });
  }

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Solicitud inválida" }, { status: 400 });
  }

  const resultado = solicitudDemoSchema.safeParse(cuerpo);
  if (!resultado.success) {
    const errores = z.flattenError(resultado.error).fieldErrors;
    // Si solo falló el honeypot, respondemos ok para no darle pistas al bot.
    if (Object.keys(errores).length === 1 && errores.sitio) return Response.json({ ok: true });
    return Response.json({ ok: false, error: "Revisa los campos marcados", errores }, { status: 422 });
  }

  const { nombre, empresa, cargo, email, telefono, empleados, plan, modulos } = resultado.data;

  try {
    const respuesta = await fetch(`${ERP_API_URL}/public/demo-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Landing-Key": process.env.LANDING_API_KEY ?? "",
        // La fija el nginx del host con la IP de la conexión, así que el visitante no puede inventarla.
        "X-Visitor-IP": request.headers.get("x-real-ip") ?? "",
      },
      body: JSON.stringify({ nombre, empresa, cargo, email, telefono, empleados, plan, modulos }),
      // El ERP avisa por correo antes de responder: se le da más margen que a una consulta.
      signal: AbortSignal.timeout(20000),
    });
    if (respuesta.status === 429) {
      return Response.json(
        { ok: false, error: "Ya recibimos varias solicitudes. Intenta de nuevo más tarde." },
        { status: 429 },
      );
    }
    if (!respuesta.ok) throw new Error(`El ERP respondió ${respuesta.status}`);
  } catch (error) {
    console.error("[demo] No se pudo registrar la solicitud en el ERP:", error);
    return Response.json(
      { ok: false, error: "No pudimos registrar tu solicitud. Intenta de nuevo en unos minutos." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
