/**
 * layout.tsx — Root Layout
 * ─────────────────────────────────────────────────────────────
 * Root layout Next.js App Router.
 * Mengatur metadata SEO dan font global.
 */

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartNose V2 — IoT Gas Monitoring Dashboard",
  description:
    "Sistem monitoring gas realtime untuk TPA (Tempat Pemrosesan Akhir). " +
    "Memantau konsentrasi CH₄ dan H₂S secara live menggunakan sensor MQ-4 dan MQ-136.",
  keywords: ["IoT", "gas monitoring", "CH4", "H2S", "TPA", "realtime", "Supabase"],
  authors: [{ name: "SmartNose Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030712",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
