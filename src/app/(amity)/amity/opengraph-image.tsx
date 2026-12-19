import { ImageResponse } from "next/og";
import { inr, programmes } from "@/content/programmes";

export const alt = "Success Mentorix: independent admission counselling for online degrees, with fees and EMI upfront";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card for WhatsApp, Facebook and the like. Brand colours from tokens.css (navy, gold). */
export default function OgImage() {
  const lowestEmi = Math.min(...programmes.map((p) => p.emi.instalment));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#1A325D", color: "#FFFFFF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#C9D3E6" }}>Success Mentorix · Independent admission counselling</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
            Find your&nbsp;<span style={{ background: "#FFC823", color: "#1A325D", padding: "0 14px", borderRadius: 10 }}>online</span>
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>degree, with fees upfront</div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 28, whiteSpace: "nowrap" }}>
          <span style={{ display: "flex", padding: "14px 24px", borderRadius: 999, background: "#FFC823", color: "#1A325D", fontWeight: 800 }}>{`${programmes.length} UGC-entitled degrees`}</span>
          <span style={{ display: "flex", padding: "14px 24px", borderRadius: 999, border: "2px solid #FFFFFF55" }}>{`EMI from ${inr(lowestEmi)}/month`}</span>
          <span style={{ display: "flex", padding: "14px 24px", borderRadius: 999, border: "2px solid #FFFFFF55" }}>Free counselling</span>
        </div>
      </div>
    ),
    size,
  );
}
