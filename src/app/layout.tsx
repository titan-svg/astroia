import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AstroIA - Astrologia Personalizada com Inteligência Artificial",
  description: "Descubra seu mapa astral, receba análises personalizadas e converse com um astrólogo IA. Relatórios detalhados, previsões e muito mais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
