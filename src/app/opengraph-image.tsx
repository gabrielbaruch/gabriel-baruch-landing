import { ImageResponse } from "next/og";

export const alt = "Gabriel Baruch — Corretor de Imóveis em Itanhaém-SP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#123a2f,#08201a)", color: "#fbfaf6" }}>
        <div style={{ fontSize: 22, letterSpacing: 8, color: "#d4b87a", textTransform: "uppercase" }}>Itanhaém e região</div>
        <div style={{ fontSize: 76, marginTop: 24, lineHeight: 1.1, maxWidth: 950 }}>Seu próximo imóvel começa com a escolha certa.</div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 48, fontSize: 28 }}>
          <div style={{ width: 60, height: 2, background: "#d4b87a", marginRight: 24 }} />
          Gabriel Baruch · Corretor de Imóveis · CRECI-SP 287.495-F
        </div>
      </div>
    ),
    size,
  );
}
