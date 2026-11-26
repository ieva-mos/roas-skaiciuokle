import { ImageResponse } from "next/og";

export const alt = "ROAS skaičiuoklė – sužinokite, ar reklama atsipirks";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0f1517",
          color: "#eef3f3",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>
          ROAS<span style={{ color: "#4fc3cc" }}>.</span>skaičiuoklė
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}>
          Sužinokite, ar reklama atsipirks, dar prieš ją paleisdami.
        </div>
        <div style={{ display: "flex", gap: 56, fontSize: 30, color: "#9fb0b2" }}>
          <span>CPA</span>
          <span>ROAS</span>
          <span>Pelnas</span>
          <span>Lūžio taškas</span>
        </div>
      </div>
    ),
    size,
  );
}
