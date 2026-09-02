import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.storeybox.co";
const siteDescription = "Infrastructure to preserve human memory.";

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
      name: "storeybox.co",
      alternateName: "storeybox",
      url: siteUrl,
      logo: `${siteUrl}/assets/g12.png`,
      description:
        "Storeybox & Co. (storeybox.co) is a public benefit corporation building infrastructure to preserve human memory — a living archive of everyday human stories. Its first product is booth, a physical storytelling booth.",
      sameAs: [
        "https://www.instagram.com/storeybox.co/",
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
      name: "storeybox.co",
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
  applicationName: "storeybox.co",
  title: {
    default: "storeybox.co",
    template: "%s | storeybox.co",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "storeybox.co",
    "storeybox & co.",
    "storeybox booth",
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
    title: "storeybox.co — infrastructure to preserve human memory",
    description: siteDescription,
    url: "/",
    siteName: "storeybox.co",
    images: [
      {
        url: "/share-preview.png?v=4",
        width: 2000,
        height: 1094,
        alt: "infrastructure to preserve human memory",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "storeybox.co — infrastructure to preserve human memory",
    description: siteDescription,
    images: ["/share-preview.png?v=4"],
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
