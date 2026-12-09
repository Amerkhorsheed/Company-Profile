import { ImageResponse } from "next/og";
import { LOGO_VIEWBOX, MARK_TILES, PILL_PATH, WORDMARK_PATH } from "../src/components/Logo/logoGeometry.js";
import { site } from "../src/content/site.js";

export const alt = `${site.name}: connected technology, built for real-world growth`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The social sharing card: logo, promise and the five disciplines on the brand ink. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #11151c 0%, #1b2230 60%, #12313a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <svg width={352} height={81} viewBox={LOGO_VIEWBOX}>
          {MARK_TILES.map(([fill, d]) => (
            <path key={fill} d={d} fill={fill} />
          ))}
          <path d={WORDMARK_PATH} fill="#ffffff" />
          <path d={PILL_PATH} fill="#68C5B8" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>Connected technology.</span>
          <span style={{ color: "#9aa3b2" }}>Built for real-world growth</span>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#c9d0db" }}>
          {["Software & ERP", "Cybersecurity", "Energy", "Smart systems", "Design"].map((item) => (
            <span
              key={item}
              style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
