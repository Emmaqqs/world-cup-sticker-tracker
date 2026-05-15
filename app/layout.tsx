import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WC 2026 Stickers",
  description: "Administra tu colección de estampas Panini del FIFA World Cup 2026",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "WC Stickers",
    startupImage: "/apple-icon.png",
  },
  formatDetection: { telephone: false },
  icons: {
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    title: "WC 2026 Sticker Tracker",
    description: "Administra tu colección de estampas Panini del FIFA World Cup 2026",
    type: "website",
  },
};


export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} dark h-full`}>
      <body className="bg-zinc-950 text-white min-h-full antialiased">
        <ServiceWorkerRegistrar />
        <div className="pb-20">
          {children}
        </div>
        <Navbar />
      </body>
    </html>
  );
}
