import { cacheLife } from "next/cache";
import { z } from "zod";
import type { ModuloId } from "@/content/site";

/** API del ERP: publica los planes y recibe las solicitudes de demo. */
export const ERP_API_URL = (
  process.env.ERP_API_URL ||
  (process.env.NODE_ENV === "production" ? "https://erp.necronet.cl/api" : "http://localhost:9000/api")
).replace(/\/$/, "");

export type Plan = {
  codigo: string;
  nombre: string;
  descripcion: string | null;
  /** Ya con formato chileno; null si el plan no ofrece ese ciclo de pago. */
  mensual: string | null;
  anual: string | null;
  diasPrueba: number;
  limites: string[];
  modulos: ModuloId[];
};

const limite = z.number().nullable();

const respuestaSchema = z.array(
  z.object({
    code: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    monthlyPrice: z.number().nullable(),
    yearlyPrice: z.number().nullable(),
    currency: z.string().nullable(),
    trialDays: z.number().nullable(),
    maxUsers: limite,
    maxProducts: limite,
    maxCustomers: limite,
    maxWarehouses: limite,
    modules: z.array(z.string()),
  }),
);

/** Ids del ERP a los de la landing. El resto (inicio, configuración) viene en todos los planes. */
const MODULOS: Record<string, ModuloId> = {
  inventory: "inventario",
  sales: "ventas",
  purchases: "compras",
  accounting: "contabilidad",
};

function precio(monto: number | null, moneda: string | null) {
  if (!monto || monto <= 0) return null;
  return moneda === "UF" || moneda === "CLF"
    ? `UF ${monto.toLocaleString("es-CL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `$${monto.toLocaleString("es-CL", { maximumFractionDigits: 0 })}`;
}

function cupo(n: number | null, uno: string, varios: string, sinLimite: string) {
  if (n === null) return sinLimite;
  return `${n.toLocaleString("es-CL")} ${n === 1 ? uno : varios}`;
}

/** Última lista buena: si el ERP no responde un rato, la página no pierde sus planes. */
let ultimos: Plan[] = [];

/**
 * Planes que el dueño marcó "Mostrar en la landing" en Plataforma > Planes. Un cambio se ve en unos
 * cinco minutos. Lista vacía si no hay ninguno o el ERP nunca respondió: la página cae al selector
 * de módulos.
 */
export async function obtenerPlanes(): Promise<Plan[]> {
  "use cache";
  try {
    const res = await fetch(`${ERP_API_URL}/public/plans`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`El ERP respondió ${res.status}`);
    ultimos = respuestaSchema.parse(await res.json()).map((p) => ({
      codigo: p.code,
      nombre: p.name,
      descripcion: p.description,
      mensual: precio(p.monthlyPrice, p.currency),
      anual: precio(p.yearlyPrice, p.currency),
      diasPrueba: p.trialDays ?? 0,
      limites: [
        cupo(p.maxUsers, "usuario", "usuarios", "Usuarios sin límite"),
        cupo(p.maxProducts, "producto", "productos", "Productos sin límite"),
        cupo(p.maxCustomers, "cliente", "clientes", "Clientes sin límite"),
        cupo(p.maxWarehouses, "bodega", "bodegas", "Bodegas sin límite"),
      ],
      modulos: p.modules.flatMap((m) => MODULOS[m] ?? []),
    }));
    cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  } catch (error) {
    console.error("[planes] No se pudieron leer los planes del ERP:", error);
    // Sin respuesta se reintenta pronto. Con expire de 5 minutos o más la página sigue siendo estática.
    cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  }
  return ultimos;
}
