import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { getDict, getLang, getTheme } from "@/lib/i18n";
import Prefs from "./prefs";
import "./globals.css";

const SITE = "https://www.struk-parkir.web.id";

export async function generateMetadata(): Promise<Metadata> {
  const [lang, t] = [await getLang(), await getDict()];
  return {
    metadataBase: new URL(SITE),
    title: { default: t.brand, template: `%s | ${t.brand}` },
    description: t.siteDesc,
    applicationName: t.brand,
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
    openGraph: { type: "website", siteName: t.brand, locale: lang === "en" ? "en_US" : "id_ID", url: SITE, title: t.brand, description: t.ogDesc },
    twitter: { card: "summary_large_image", title: t.brand, description: t.ogDesc },
  };
}

export const viewport: Viewport = { themeColor: "#0f1020" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [lang, theme, t] = [await getLang(), await getTheme(), await getDict()];
  return (
    <html lang={lang} data-theme={theme}>
      <body>
        {children}
        <Prefs lang={lang} theme={theme} label={t.prefs.lang} toLight={t.prefs.toLight} toDark={t.prefs.toDark} />
        <Analytics />
      </body>
    </html>
  );
}
