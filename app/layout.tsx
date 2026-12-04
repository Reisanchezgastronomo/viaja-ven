import type { Metadata } from "next";
import { Outfit, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { PlanProvider } from "@/lib/plan-context";
import AppShell from "@/components/layout/AppShell";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  style: ["normal", "italic"],
});

// Dominio público de la plataforma. Debe coincidir con la URL que se comparte.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://viaja-ven-rei-sanchez.vercel.app";
const shareImage = siteUrl + "/api/og?v=4";
const pageTitle = "VIAJA | Plataforma de turismo gastronómico";
const shareDescription = "Conectamos rutas, marcas y experiencias gastronómicas para transformar territorios en destinos de valor y generar nuevas oportunidades de negocio.";

export const metadata: Metadata = {
  title: pageTitle + " · Venezuela Auténtica",
  description: shareDescription + " VIAJA forma parte de Venezuela Auténtica.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: pageTitle + " · Venezuela Auténtica",
    description: shareDescription + " VIAJA forma parte de Venezuela Auténtica.",
    url: siteUrl,
    siteName: "Venezuela Auténtica",
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: "Venezuela Auténtica · VIAJA | Plataforma de turismo gastronómico",
        type: "image/png",
      },
    ],
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle + " · Venezuela Auténtica",
    description: shareDescription + " VIAJA forma parte de Venezuela Auténtica.",
    images: [shareImage],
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
