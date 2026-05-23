import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aprova — Curriculo aprovado pelo ATS",
  description:
    "Crie curriculos profissionais e otimize para filtros ATS com IA. Score de compatibilidade, analise de keywords e reescrita automatica. Gratis para comecar.",
  openGraph: {
    title: "Aprova — Curriculo aprovado pelo ATS",
    description: "Analise ATS com IA. Score, keywords e reescrita automatica.",
    type: "website",
    siteName: "Aprova",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aprova — Curriculo aprovado pelo ATS",
    description: "Analise ATS com IA. Score, keywords e reescrita automatica.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
