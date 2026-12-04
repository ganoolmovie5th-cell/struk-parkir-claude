import { ImageResponse } from "next/og";

export const alt = "Struk Parkir - cetak struk parkir mobil dengan biaya otomatis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg,#1b1450,#0f1020)", color: "#f3f2ff" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#7c5cff", display: "flex", alignItems: "center", justifyContent: "center", marginRight: 22, fontSize: 48 }}>P</div>
          Struk Parkir
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 40, lineHeight: 1.1 }}>Cetak struk parkir mobil, biaya otomatis.</div>
        <div style={{ fontSize: 32, color: "#9da0c4", marginTop: 28 }}>struk-parkir.web.id</div>
      </div>
    ),
    size,
  );
}
