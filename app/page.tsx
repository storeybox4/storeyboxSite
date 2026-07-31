"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import InfiniteGallery from "./InfiniteGallery";

const EarthSequence = dynamic(() => import("./EarthSequence"), { ssr: false });

// Photo numbers grouped by visual category. InfiniteGallery interleaves the
// categories when dealing tiles so every screenful shows a near-equal mix
// instead of random clumps of one style.
const GALLERY_CATEGORIES: Record<string, number[]> = {
  people: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    49, 89, 133, 136, 137, 138, 139, 145, 147, 150, 151, 153, 154, 156, 164,
    166, 170, 173, 184, 193, 194, 196, 198, 199, 200, 201, 203, 208, 213, 214,
    215, 220,
  ],
  // Parents and children, partners, spouses — the relationships themselves
  // rather than portraits of individuals, which stay in `people`.
  family: [
    174, 181, 183, 185, 186, 195, 202, 204, 206, 207, 212, 217, 219, 223, 225,
    229, 230,
  ],
  heritage: [
    41, 42, 43, 48, 52, 53, 55, 56, 58, 59, 60, 61, 62, 67, 68, 131, 132, 134,
    135, 140, 148, 149, 152, 157, 158, 160, 162, 163, 167, 169, 216,
  ],
  war: [63, 64, 65, 66, 76, 77, 85, 86, 87, 88],
  monuments: [
    44, 45, 46, 47, 50, 51, 54, 57, 69, 70, 71, 72, 73, 74, 75, 78, 79, 80, 81,
    82, 83, 84, 141, 142, 143, 146, 161, 168,
  ],
  // Places and objects of worship across traditions. Kept separate from
  // `monuments` because the subject is the rite, not the architecture.
  faith: [171, 172, 182, 197, 205, 209, 210, 224, 226, 228],
  nature: [
    90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106,
    107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121,
    122, 123, 124, 125, 126, 127, 128, 129, 130, 144, 155, 159, 165, 175, 176,
    177, 178, 179, 180, 187, 188, 189, 190, 191, 192, 211, 218, 221, 222, 227,
  ],
};

const GALLERY_IMAGES = Object.entries(GALLERY_CATEGORIES).flatMap(
  ([category, nums]) =>
    nums.map((n) => ({
      src: `/gallery/photo-${String(n).padStart(2, "0")}.jpg`,
      alt: "",
      category,
    }))
);

// How long the gallery warp-jump runs before we cut to space. The cut lands
// at the white-flash peak; the flash then dissolves over the space scene.
const WARP_MS = 1900;

type Phase = "idle" | "warp" | "earth";

export default function Home() {
  const [hoverZoom, setHoverZoom] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");

  // Warp phase: preload the Earth module + textures, then swap in the space
  // scene while the screen is fully white so the cut is invisible.
  useEffect(() => {
    if (phase !== "warp") return;
    import("./EarthSequence");
    const id = setTimeout(() => setPhase("earth"), WARP_MS);
    return () => clearTimeout(id);
  }, [phase]);

  return (
    <main className="stealth">
      {phase !== "earth" && (
        <div className="stealth-gallery" aria-hidden="true">
          <InfiniteGallery
            backgroundColor="#0C0C0B"
            images={GALLERY_IMAGES}
            autoZoom={hoverZoom || phase === "warp"}
            warp={phase === "warp"}
          />
        </div>
      )}

      {/* Stays mounted through the earth phase so the white bloom can
          dissolve over the space scene instead of cutting away. */}
      {phase !== "idle" && <div className="plot-warp-flash" aria-hidden="true" />}

      {phase === "earth" && <EarthSequence onExit={() => setPhase("idle")} />}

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

      <div
        className={`stealth-inner${phase !== "idle" ? " stealth-inner-hidden" : ""}`}
      >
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
          onMouseEnter={() => setHoverZoom(true)}
          onMouseLeave={() => setHoverZoom(false)}
          onClick={() => phase === "idle" && setPhase("warp")}
        >
          for the plot
        </p>
      </div>
    </main>
  );
}
