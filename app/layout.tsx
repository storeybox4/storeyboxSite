import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "storeybox",
  description:
    "A physical storytelling booth, placed where life actually happens.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "storeybox",
    description:
      "A physical storytelling booth, placed where life actually happens.",
    images: [
      {
        url: "/share-preview.png",
        width: 1365,
        height: 768,
        alt: "future you is watching",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "storeybox",
    description:
      "A physical storytelling booth, placed where life actually happens.",
    images: ["/share-preview.png"],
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
          href="/favicon.svg"
          type="image/svg+xml"
          sizes="any"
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
