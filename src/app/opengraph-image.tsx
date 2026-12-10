import { ImageResponse } from "next/og";
import portfolioData from "../data/portfolio.json";
import { PortfolioData } from "../types/portfolio";

const data: PortfolioData = portfolioData as PortfolioData;

export const alt = `${data.personalInfo.profileName} | ${data.personalInfo.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#8bc63f";
const TAGS = ["Laravel", "Next.js", "MCP", "RAG", "Voice AI", "LLM Automation"];

// Social preview card (Open Graph + X/Twitter fallback), rendered at build time.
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
          padding: "72px 80px",
          backgroundColor: "#141414",
          backgroundImage: "radial-gradient(circle at 15% 10%, rgba(139,198,63,0.22), transparent 45%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 30 }}>
            <span style={{ color: ACCENT }}>M</span>uhammad<span style={{ color: ACCENT }}>S</span>ami
            <span style={{ color: ACCENT }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#94a3b8" }}>{data.personalInfo.website}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            {data.personalInfo.profileName}
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, color: ACCENT, marginTop: 12 }}>
            {data.personalInfo.title}
          </div>
          <div style={{ fontSize: 28, color: "#cbd5e1", marginTop: 24, maxWidth: 960, lineHeight: 1.4 }}>
            Production systems with AI built in: MCP servers, RAG, voice agents and LLM automation.
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {TAGS.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 22,
                padding: "8px 18px",
                borderRadius: 999,
                border: "1px solid rgba(139,198,63,0.4)",
                background: "rgba(139,198,63,0.1)",
                color: "#e2e8f0",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
