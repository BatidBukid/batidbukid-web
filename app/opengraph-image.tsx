import { ImageResponse } from "next/og";

export const alt = "BatidBukid — Connecting Filipino Agriculture";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px 84px",
          background:
            "linear-gradient(135deg, #043b27 0%, #064e32 52%, #0e7c44 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "#a8d957",
              color: "#064e32",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 900,
            }}
          >
            B
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              display: "flex",
            }}
          >
            BATID<span style={{ color: "#a8d957" }}>BUKID</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Connecting Farmers.</span>
            <span style={{ color: "#a8d957" }}>Growing Opportunities.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "rgba(232, 245, 236, 0.9)",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Empowering Filipino farmers, suppliers, cooperatives, and buyers
            with market opportunities and agricultural knowledge.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#c8f078",
            fontWeight: 700,
          }}
        >
          <span>By SULONG-TECH</span>
          <span>Philippines</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
