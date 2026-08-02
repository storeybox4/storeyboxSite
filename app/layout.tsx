import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.storeybox.club";
const siteDescription = "Frontier infrastructure to preserve human memory.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "storeybox",
      url: siteUrl,
      logo: `${siteUrl}/assets/g12.png`,
      description:
        "Storeybox is a public benefit corporation building frontier infrastructure to preserve human memory — a living archive of everyday human stories, starting with a physical storytelling booth.",
      sameAs: [
        "https://www.instagram.com/storeyboxhq/",
        "https://www.linkedin.com/company/storeybox",
      ],
      founder: [
        {
          "@type": "Person",
          name: "Guru Lingamallu",
          sameAs: "https://www.linkedin.com/in/gurul/",
        },
        {
          "@type": "Person",
          name: "Andreas Gabriel Johnson",
          sameAs: "https://www.linkedin.com/in/andreasgabrieljohnson/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "storeybox",
      inLanguage: "en-US",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      description: siteDescription,
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "storeybox",
  title: {
    default: "storeybox",
    template: "%s | storeybox",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "storeybox",
    "storytelling booth",
    "photo booth",
    "video booth",
    "campus activation",
    "event activation",
    "analog photostrip",
  ],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "storeybox — frontier infrastructure to preserve human memory",
    description: siteDescription,
    url: "/",
    siteName: "storeybox",
    images: [
      {
        url: "/share-preview.png?v=3",
        width: 2000,
        height: 1138,
        alt: "frontier infrastructure to preserve human memory",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "storeybox — frontier infrastructure to preserve human memory",
    description: siteDescription,
    images: ["/share-preview.png?v=3"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="/favicon.png"
          type="image/png"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
