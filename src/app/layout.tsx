import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics, AnalyticsNoScript } from "@/components/Analytics";
import { SiteHeader } from "@/components/SiteHeader";
import { siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ROAS skaičiuoklė – reklamos biudžeto planavimas",
    template: "%s · ROAS skaičiuoklė",
  },
  description:
    "Suskaičiuokite, kiek konversijų, pajamų ir pelno atneš reklamos biudžetas. CPA, ROAS ir lūžio taškas per kelias sekundes.",
  openGraph: {
    type: "website",
    locale: "lt_LT",
    siteName: "ROAS skaičiuoklė",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#161b1c" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="lt" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AnalyticsNoScript />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted flex flex-wrap gap-x-6 gap-y-2 justify-between">
            <span>ROAS skaičiuoklė</span>
            <span>Skaičiavimai yra prognozė, ne garantija.</span>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
