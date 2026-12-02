import { ImageResponse } from "next/og";

export const alt = "Brio VANTAGE. Tech brands. Creators who can actually explain them.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F4F1EA",
          color: "#0E1218",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6 }}>BRIO VANTAGE</div>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.02, maxWidth: 980 }}>
          Tech brands. Creators who can actually explain them.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 22, height: 22, background: "#E8FF47" }} />
          <div style={{ display: "flex", fontSize: 28, color: "#5C6570" }}>
            Influencer marketing for technology companies
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
