import { ImageResponse } from "next/og";
import { programmes, universities } from "@/content/site";

export const alt = "Success Mentorix: compare online degrees and get free, independent admission counselling";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share card for every main-site page without its own image. Colours mirror sm.css (navy band, saffron). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#13284B", color: "#FFFFFF", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#C9D3E6", fontFamily: "sans-serif" }}>Success Mentorix, independent admission counselling</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", fontSize: 80, lineHeight: 1.05 }}>Compare online degrees,</div>
          <div style={{ display: "flex", fontSize: 80, lineHeight: 1.05, color: "#F5A524" }}>fees upfront.</div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 28, fontFamily: "sans-serif", whiteSpace: "nowrap" }}>
          <span style={{ display: "flex", padding: "14px 24px", borderRadius: 999, background: "#F5A524", color: "#13284B", fontWeight: 700 }}>{`${universities.length} universities, ${programmes.length} programmes`}</span>
          <span style={{ display: "flex", padding: "14px 24px", borderRadius: 999, border: "2px solid #FFFFFF55" }}>Free counselling</span>
        </div>
      </div>
    ),
    size,
  );
}
