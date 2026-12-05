import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "royandresdev | Páginas web rápidas para negocios en Lima",
  description:
    "Diseño y desarrollo de Landing Pages y Webs Corporativas rápidas en celular que convierten tus anuncios en clientes por WhatsApp.",
  icons: {
    icon: "/Logo.svg",
  },
  keywords: [
    "royandresdev",
    "Roy Huaman",
    "diseño web Lima",
    "landing page Perú",
    "páginas web para clínicas",
  ],
  authors: [{ name: "Roy Huaman" }],
  openGraph: {
    title: "royandresdev | Páginas web que convierten anuncios en clientes",
    description:
      "Landing Pages y Webs Corporativas rápidas en celular, conectadas directo a tu WhatsApp y sin mensualidades obligatorias.",
    siteName: "royandresdev",
    locale: "es_PE",
    type: "website",
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  display: "swap",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${dmSans.variable} antialiased font-dm-sans bg-black-2 text-gray-5`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
