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
  title: "Atendimento Pediatria em Salvador | Dra. Juliana Karaoglan",
  description: "Pediatra experiente em Salvador. Atendimento de Pediatria e Pneumopediatria com urgência, convênio e particular, consulta dedicada com retorno incluso. Dra. Juliana Karaoglan.",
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
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PHM824NJ');`}} />
        {/* End Google Tag Manager */}
      </head>
      <body className={`${playfair.variable} ${cairo.variable} font-body`}>
        {/* Google Tag Manager (noscript) */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PHM824NJ" height="0" width="0" style={{display:'none',visibility:'hidden'}}></iframe></noscript>
        {/* End Google Tag Manager (noscript) */}
        <main>{children}</main>
        <Footer />
        <StickyBar />
      </body>
    </html>
  );
}
