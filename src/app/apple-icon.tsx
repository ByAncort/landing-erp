import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Mismo dibujo que icon.svg, en PNG para iOS. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#000" }}>
        <svg width="180" height="180" viewBox="192 192 640 640">
          <path
            fill="#fff"
            d="M281 256H420L610 446V558L388 336H362V768H281ZM742 768H604L414 578V466L635 687H661V256H742Z"
          />
        </svg>
      </div>
    ),
    size,
  );
}
