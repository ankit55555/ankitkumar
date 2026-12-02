import { ImageResponse } from "next/og";

export const alt = "Ankit Chaudhary — Lead Shopify Plus Developer & Solutions Architect";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#1a1a1a";

export default function Image() {
  const pills = ["Shopify Plus", "Solutions Architect", "Shopify Functions", "Performance Audits"];
  const brands = "Jack & Jones · Vero Moda · ONLY · Jeune Premier";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf8f4",
          padding: 72,
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: INK,
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AC
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#6b6b6b" }}>ankitkumar-chaudhary.vercel.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            Ankit Chaudhary
          </div>
          <div
            style={{ display: "flex", alignItems: "center", fontSize: 42, lineHeight: 1.2, marginTop: 20, whiteSpace: "nowrap" }}
          >
            Lead Shopify Plus Developer &amp;&nbsp;
            <span
              style={{
                display: "flex",
                background: "#84cc16",
                padding: "2px 14px",
                whiteSpace: "nowrap",
                flexShrink: 0,
                border: `3px solid ${INK}`,
                borderRadius: 10,
              }}
            >
              Solutions Architect
            </span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#6b6b6b", marginTop: 28 }}>
            30+ eCommerce builds · {brands}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {pills.map((p) => (
            <div
              key={p}
              style={{
                display: "flex",
                lineHeight: 1,
                whiteSpace: "nowrap",
                flexShrink: 0,
                padding: "14px 22px",
                borderRadius: 999,
                border: `3px solid ${INK}`,
                background: "#fff",
                boxShadow: `5px 5px 0 ${INK}`,
                fontSize: 26,
                fontWeight: 600,
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
