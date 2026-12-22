import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const celda = (color: string, opacity = 1) => (
    <div style={{ width: 52, height: 52, borderRadius: 13, background: color, opacity }} />
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08080a",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", width: 116, gap: 12 }}>
          {celda("#ece7dc")}
          {celda("#b3202c")}
          {celda("#ece7dc")}
          {celda("#ece7dc", 0.35)}
        </div>
      </div>
    ),
    size,
  );
}
