import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lumi Creatives | Premium Digital & Spreadsheet Automation Agency",
  description: "Lumi Creatives transforms tedious, manual spreadsheet tasks and workflow operations into lightning-fast, high-end automated systems using VBA, Power Automate, Python, and AI integrations.",
  keywords: "Excel automation, spreadsheet automation, VBA macros, Power Automate agency, Python data automation, Lumi Creatives, workflow automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
