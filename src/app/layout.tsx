import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import { Playfair_Display, Cairo } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
});

const cairo = Cairo({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "Dra. Juliana Karaoglan",
  description: "Dra. Juliana Karaoglan",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${playfair.variable} ${cairo.variable} font-body`}>
        <main>{children}</main>
        <Footer />
        <StickyBar />
      </body>
    </html>
  );
}
