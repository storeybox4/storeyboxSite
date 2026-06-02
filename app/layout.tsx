import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://storeybox.club";
const siteDescription =
  "Storeybox is a physical storytelling booth that gives people a private cinematic film and analog photostrip to keep.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "storeybox",
  title: {
    default: "storeybox | physical storytelling booth",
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
    title: "storeybox | physical storytelling booth",
    description: siteDescription,
    url: "/",
    siteName: "storeybox",
    images: [
      {
        url: "/share-preview.png",
        width: 1920,
        height: 1080,
        alt: "future you is watching",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "storeybox | physical storytelling booth",
    description: siteDescription,
    images: ["/share-preview.png"],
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
      <body>{children}</body>
    </html>
  );
}
