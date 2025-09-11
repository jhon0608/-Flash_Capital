import type { Metadata } from "next";
import "./globals.css";
import { Providers } from '@/components/Providers';

export const metadata: Metadata = {
  title: "Flash Capital - El Mejor Fondo de Inversiones del Mundo",
  description: "Fondo de inversión profesional administrado por Omar Sosa, Carlos Cueva y Omar Sosa Jr. Inversiones reales, rendimientos excepcionales.",
  keywords: "fondo de inversión, flash capital, omar sosa, carlos cueva, inversiones, bolsa de valores, finanzas",
  authors: [{ name: "Flash Capital Team" }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-slate-950 text-white overflow-x-hidden font-inter">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
