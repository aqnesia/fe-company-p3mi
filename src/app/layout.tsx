import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://p3mi.aqnesia.com";

export const viewport: Viewport = {
  themeColor: "#C62931",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PT. AQNESIA MULTI USAHA | P3MI Resmi Penempatan Kerja Taiwan",
    template: "%s",
  },
  description:
    "PT. AQNESIA MULTI USAHA adalah Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) resmi dan terpercaya untuk penempatan kerja formal & caregiver ke Taiwan dengan pelatihan tersertifikasi di Surakarta.",
  keywords: [
    "P3MI",
    "PT Aqnesia Multi Usaha",
    "Penempatan Kerja Taiwan",
    "Pekerja Migran Indonesia",
    "Lowongan Kerja Taiwan Resmi",
    "LPK P3MI Surakarta",
    "Caregiver Taiwan",
    "Manufacturing Taiwan",
  ],
  icons: {
    icon: "/logo/logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PT. AQNESIA MULTI USAHA | P3MI Resmi Penempatan Kerja Taiwan",
    description:
      "Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) resmi dengan pelatihan terakreditasi dan penempatan langsung ke mitra industri Taiwan.",
    type: "website",
    url: siteUrl,
    siteName: "PT. AQNESIA MULTI USAHA",
    locale: "id_ID",
    images: [
      {
        url: "/logo/logo.png",
        alt: "PT. AQNESIA MULTI USAHA - P3MI Resmi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT. AQNESIA MULTI USAHA | P3MI Resmi Penempatan Kerja Taiwan",
    description:
      "Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) resmi dengan pelatihan terakreditasi dan penempatan langsung ke mitra industri Taiwan.",
    images: ["/logo/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "PT. AQNESIA MULTI USAHA",
        alternateName: "P3MI Aqnesia Multi Usaha",
        url: siteUrl,
        logo: `${siteUrl}/logo/logo.png`,
        description:
          "Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) resmi untuk penempatan kerja formal dan caregiver ke Taiwan.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surakarta",
          addressRegion: "Jawa Tengah",
          addressCountry: "ID",
        },
      },
      {
        "@type": "WebSite",
        name: "PT. AQNESIA MULTI USAHA",
        url: siteUrl,
        inLanguage: "id-ID",
      },
    ],
  };

  return (
    <html lang="id">
      <body className="antialiased selection:bg-[#C62931] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
