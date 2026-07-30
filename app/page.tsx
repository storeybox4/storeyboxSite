"use client";

import { useState } from "react";
import Link from "next/link";
import InfiniteGallery from "./InfiniteGallery";

const GALLERY_IMAGES = Array.from({ length: 130 }, (_, i) => ({
  src: `/gallery/photo-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: "",
}));

export default function Home() {
  const [warp, setWarp] = useState(false);

  return (
    <main className="stealth">
      <div className="stealth-gallery" aria-hidden="true">
        <InfiniteGallery
          backgroundColor="#0C0C0B"
          images={GALLERY_IMAGES}
          autoZoom={warp}
        />
      </div>

      <header className="stealth-header">
        <span className="stealth-wordmark">storeybox</span>
        <div className="stealth-products">
          <Link href="/booth" className="stealth-product stealth-product-link">
            booth
          </Link>
          <span className="stealth-product">home</span>
          <span className="stealth-product">circle</span>
        </div>
      </header>

      <div className="stealth-inner">
        <h1 className="stealth-headline">
          frontier infrastructure
          <br />
          to preserve human memory
        </h1>
        <p className="stealth-statement">
          every life holds a story worth remembering.
          <br />{" "}
          we&apos;re building a living archive to carry it forward.
        </p>
        <p
          className="stealth-plot"
          onMouseEnter={() => setWarp(true)}
          onMouseLeave={() => setWarp(false)}
        >
          for the plot
        </p>
      </div>
    </main>
  );
}
