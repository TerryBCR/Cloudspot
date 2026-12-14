import type { Metadata } from "next";
import { Archivo_Black, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: ["400"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cloudspottt.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Cloudspot",
  description:
    "Súbete a la nube — Vapes recargables, Kit Life Pod Eco II y cartuchos 10K en Cusco. Entregas en Real Plaza o coordinación. Solo mayores de 18 años.",
  openGraph: {
    title: "Cloudspot — Súbete a la nube",
    description:
      "Kit Life Pod Eco II desde S/ 70 y cartuchos 10K en Cusco. Pedidos directos por WhatsApp.",
    url: "/",
    siteName: "Cloudspot",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloudspot — Súbete a la nube",
    description:
      "Kit Life Pod Eco II desde S/ 70 y cartuchos 10K en Cusco. Solo mayores de 18 años.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${archivoBlack.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F3EE] text-[#0A0A0A]">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: "0px",
              border: "2px solid #0A0A0A",
              boxShadow: "4px 4px 0px #0A0A0A",
              background: "#FFFFFF",
              color: "#0A0A0A",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "13px",
            },
          }}
        />
      </body>
    </html>
  );
}
