import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAVORA — Fine Dining, Old Town",
  description:
    "Step inside SAVORA: a candlelit dining room of plaster arches, walnut and glass. Seasonal tasting menus, a personal wine list and unhurried hospitality.",
  openGraph: {
    title: "SAVORA — Fine Dining",
    description: "A candlelit dining room, a seasonal menu and nobody hurrying you.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#120c08",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
