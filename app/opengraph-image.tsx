import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0b1120",
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(124,58,237,0.55), transparent 55%), radial-gradient(circle at 82% 78%, rgba(14,165,233,0.5), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 52,
              height: 52,
              borderRadius: 16,
              background: "linear-gradient(135deg, #7c3aed, #0ea5e9)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "white",
            }}
          >
            M
          </div>
          <span style={{ fontSize: 28, color: "#94a3b8", fontWeight: 600 }}>
            mojnu.dev
          </span>
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.12,
            maxWidth: 920,
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 34,
            fontWeight: 500,
            color: "#c4b5fd",
          }}
        >
          {`${siteConfig.role} — React · Next.js · Tailwind CSS`}
        </div>
      </div>
    ),
    { ...size }
  );
}
