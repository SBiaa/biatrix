import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Bia Tarot · Tarô em áudio",
    template: "%s · Bia Tarot",
  },
  description:
    "Leituras de tarô em áudio. Você pergunta, as cartas respondem e a Bia te conta tudo em áudio.",
  applicationName: "Bia Tarot",
  openGraph: {
    siteName: "Bia Tarot",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorantGaramond.variable} ${cinzel.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-canvas text-tinta font-body">
        {children}
      </body>
    </html>
  );
}
