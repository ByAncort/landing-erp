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
          background: "#17150f",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", width: 116, gap: 12 }}>
          {celda("#ede9df")}
          {celda("#7c3aed")}
          {celda("#ede9df")}
          {celda("#ede9df", 0.35)}
        </div>
      </div>
    ),
    size,
  );
}
