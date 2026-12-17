import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = `${siteConfig.name} | Corretor de Imóveis em Itanhaém-SP`;
const description =
  "Compre ou venda sua casa em Itanhaém e região com atendimento profissional. Gabriel Baruch, corretor de imóveis — CRECI-SP 287.495-F — FCX Imobiliária.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  keywords: ["corretor de imóveis Itanhaém", "casas à venda Itanhaém", "vender casa Itanhaém", "imóveis litoral sul SP", "FCX Imobiliária", "Gabriel Baruch"],
  authors: [{ name: siteConfig.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: siteConfig.name, title, description },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#08201a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: siteConfig.name,
  description,
  url: siteConfig.url,
  areaServed: siteConfig.region,
  address: { "@type": "PostalAddress", addressLocality: "Itanhaém", addressRegion: "SP", addressCountry: "BR" },
  parentOrganization: { "@type": "Organization", name: siteConfig.agency, url: siteConfig.contact.agencySite },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
