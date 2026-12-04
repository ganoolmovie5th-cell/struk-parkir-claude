import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const SITE = "https://www.struk-parkir.web.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Struk Parkir", template: "%s | Struk Parkir" },
  description: "Sistem internal operator untuk membuat dan mencetak struk parkir mobil dengan durasi dan biaya otomatis.",
  applicationName: "Struk Parkir",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Struk Parkir",
    locale: "id_ID",
    url: SITE,
    title: "Struk Parkir",
    description: "Buat dan cetak struk parkir mobil dengan durasi dan biaya otomatis.",
  },
  twitter: { card: "summary_large_image", title: "Struk Parkir", description: "Buat dan cetak struk parkir mobil dengan durasi dan biaya otomatis." },
};

export const viewport: Viewport = { themeColor: "#0f1020" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
