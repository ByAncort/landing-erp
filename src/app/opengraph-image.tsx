import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.nombre}: tu planilla tuvo una buena vida. Déjala descansar. Inventario, ventas, compras, contabilidad e impuestos en un solo sistema, hecho en Chile`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const celda = (color: string, opacity = 1) => (
    <div style={{ width: 22, height: 22, borderRadius: 5, background: color, opacity }} />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "64px 72px",
          background: "#f7f6f2",
          color: "#17150f",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", width: 50, gap: 6 }}>
              {celda("#17150f")}
              {celda("#7c3aed")}
              {celda("#17150f")}
              {celda("#17150f", 0.25)}
            </div>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>necronet</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 600, lineHeight: 1.08 }}>
            {hero.titulo.map((l) => (
              <div key={l} style={{ display: "flex" }}>
                {l}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", fontSize: 24, color: "#55524a" }}>
            Inventario · Ventas · Compras · Contabilidad · Impuestos · Hecho en Chile
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 260,
            padding: "56px 24px 36px",
            borderRadius: "130px 130px 12px 12px",
            background: "#26241d",
            color: "#ede9df",
            transform: "rotate(-3deg)",
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600 }}>Q.E.P.D.</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 16 }}>{hero.lapida.archivo}</div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 16, opacity: 0.6 }}>{hero.lapida.fechas}</div>
        </div>
      </div>
    ),
    size,
  );
}
