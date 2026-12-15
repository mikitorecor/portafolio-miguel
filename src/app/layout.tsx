import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Diseño y desarrollo web para negocios | InfoTec",
  description:
    "Creo páginas web, landing pages y sistemas a medida para negocios que quieren más clientes. Diseño premium, rápido y enfocado en conversión.",
  keywords: [
    "diseño web",
    "página web para negocios",
    "landing page",
    "sistema a medida",
    "desarrollo web",
  ],
  openGraph: {
    title: "Diseño y desarrollo web para negocios | InfoTec",
    description:
      "Páginas web, landing pages y sistemas a medida enfocados en conversión.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-fog">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
