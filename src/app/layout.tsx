import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Archivo_Black, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Anton({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const heavy = Archivo_Black({ variable: "--font-heavy", subsets: ["latin"], weight: "400" });
const serif = Playfair_Display({ variable: "--font-serif", subsets: ["latin"], weight: ["900"], style: ["italic"] });
const body = Archivo({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Animesh Jadhav",
  description:
    "Computer Science and Data Science student at Rutgers. Machine learning research, generative models, and infrastructure.",
  openGraph: {
    title: "Animesh Jadhav",
    description:
      "Computer Science and Data Science student at Rutgers. Machine learning research, generative models, and infrastructure.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b0b0b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${heavy.variable} ${serif.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
