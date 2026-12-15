import type { Metadata, Viewport } from "next";
import { Cinzel, Nunito } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Jerry Zheng · Software Engineer",
  description: "Portfolio of Jerry Zheng, a Computer Science student at Columbia University building full-stack, data and security projects.",
};

export const viewport: Viewport = { themeColor: "#121527" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
