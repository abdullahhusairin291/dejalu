import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { site } from "@/data/data";
import { barbershopJsonLd, baseUrl, seoDescription, seoTitle } from "@/lib/seo";
import "./globals.css";

const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const display = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young" });

// Canonical dan gambar bagikan butuh alamat lengkap, jadi baru muncul setelah site.url diisi.
const shareImages = baseUrl
  ? [{ url: site.shareImage.src, width: 1200, height: 630, alt: site.shareImage.alt }]
  : undefined;

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription || undefined,
  applicationName: site.name,
  metadataBase: baseUrl ? new URL(baseUrl) : undefined,
  alternates: baseUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: site.name,
    title: seoTitle,
    description: seoDescription || undefined,
    url: baseUrl ? "/" : undefined,
    images: shareImages,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = { themeColor: "#0b090a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${body.variable} ${display.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(barbershopJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
