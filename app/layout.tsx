import type { Metadata } from "next";
import { Outfit, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { PlanProvider } from "@/lib/plan-context";
import AppShell from "@/components/layout/AppShell";
import { publicSiteUrl, activeSiteUrl, shareImageUrl } from "@/lib/share-metadata";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  style: ["normal", "italic"],
});

// Enlaces distribuidos por WhatsApp, DM y correo: metadatos de la URL compartida.
// La URL canónica pública permanece intacta; la vista previa muestra sus propios artes.
export const metadata: Metadata = {
  title: "VIAJA | Turismo gastronómico · Venezuela Auténtica",
  description: "Descubre Venezuela a través de su patrimonio, cultura y sabores. Explora experiencias, gastronomía, alojamiento, transporte y programas para grupos en VIAJA.",
  metadataBase: new URL(activeSiteUrl),
  alternates: { canonical: publicSiteUrl },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: {
    title: "VIAJA | Turismo gastronómico · Venezuela Auténtica",
    description: "Conectamos rutas, marcas y experiencias gastronómicas para descubrir territorios con identidad. Conoce VIAJA.",
    url: activeSiteUrl,
    siteName: "VIAJA · Venezuela Auténtica",
    images: [{
      url: shareImageUrl("colonia"),
      width: 1200,
      height: 630,
      alt: "VIAJA · Turismo gastronómico y experiencias de Venezuela Auténtica",
      type: "image/jpeg",
    }],
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VIAJA Venezuela | Turismo gastronómico",
    description: "Experiencias, rutas e identidad gastronómica. Conoce VIAJA, de Venezuela Auténtica.",
    images: [shareImageUrl("colonia")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${outfit.variable} ${inter.variable} ${playfair.variable} antialiased font-sans`}
      >
        <PlanProvider>
          <AppShell>{children}</AppShell>
        </PlanProvider>
      </body>
    </html>
  );
}
