"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import InfiniteGallery from "./InfiniteGallery";
import { Wordmark } from "./Wordmark";

const EarthSequence = dynamic(() => import("./EarthSequence"), { ssr: false });

// Photo numbers grouped by visual category. InfiniteGallery interleaves the
// categories when dealing tiles so every screenful shows a near-equal mix
// instead of random clumps of one style.
const GALLERY_CATEGORIES: Record<string, number[]> = {
  people: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    49, 89, 133, 136, 137, 138, 139, 145, 147, 150, 151, 153, 154, 156, 164,
    166, 177, 183, 185, 201, 204, 215, 224, 225, 227, 229, 230, 231, 232, 234,
    239, 244, 245, 246, 251,
  ],
  // Parents and children, partners, spouses — the relationships themselves
  // rather than portraits of individuals, which stay in `people`.
  family: [
    205, 212, 214, 216, 217, 226, 233, 235, 237, 238, 243, 248, 250, 254, 256,
    260, 261,
  ],
  heritage: [
    41, 42, 43, 48, 52, 53, 55, 56, 58, 59, 60, 61, 62, 67, 68, 131, 132, 134,
    135, 140, 148, 149, 152, 157, 158, 160, 162, 163, 167, 169, 170, 180, 181,
    182, 247,
  ],
  war: [63, 64, 65, 66, 76, 77, 85, 86, 87, 88],
  monuments: [
    44, 45, 46, 47, 50, 51, 54, 57, 69, 70, 71, 72, 73, 74, 75, 78, 79, 80, 81,
    82, 83, 84, 141, 142, 143, 146, 161, 168, 186, 188,
  ],
  // Places and objects of worship across traditions. Kept separate from
  // `monuments` because the subject is the rite, not the architecture.
  faith: [
    202, 203, 213, 228, 236, 240, 241, 255, 257, 259,
  ],
  nature: [
    90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106,
    107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121,
    122, 123, 124, 125, 126, 127, 128, 129, 130, 144, 155, 159, 165, 187, 206,
    207, 208, 209, 210, 211, 218, 219, 220, 221, 222, 223, 242, 249, 252, 253,
  ],
  architecture: [171, 173, 176, 189],
  art: [172, 178, 184],
  sport: [
    174, 175, 179, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200,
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
// at the blackout peak; the overlay holds black until the earth scene has
// painted its first frame, then snaps off in one fast fade.
const WARP_MS = 2400;

// Background music for the warp + earth sequence. Starts from the top on
// every "for the plot" click; fades out when the visitor exits back to idle.
const WARP_AUDIO_SRC = "/audio/cathedral-drift.mp3";
const AUDIO_FADE_MS = 1200;

type Phase = "idle" | "warp" | "earth";

export default function Home() {
  const [hoverZoom, setHoverZoom] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [revealed, setRevealed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  // Lazily create the audio element; called on hover so the file is already
  // buffering by the time the visitor clicks.
  const ensureAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio(WARP_AUDIO_SRC);
      audio.preload = "auto";
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  // Stop the music, optionally with a short fade. The fade is deadline-based
  // rather than volume-based: iOS Safari silently ignores writes to
  // `audio.volume`, so a loop that waits for volume to reach zero never
  // terminates there. Here the volume ramp is best-effort and the pause at
  // the deadline is guaranteed.
  const stopAudio = useCallback((fade: boolean) => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    const audio = audioRef.current;
    if (!audio || audio.paused) return;
    if (!fade) {
      audio.pause();
      audio.volume = 1;
      return;
    }
    const startVolume = audio.volume;
    const startedAt = performance.now();
    fadeTimerRef.current = window.setInterval(() => {
      const t = (performance.now() - startedAt) / AUDIO_FADE_MS;
      if (t >= 1 || audio.paused) {
        audio.pause();
        audio.volume = 1;
        if (fadeTimerRef.current !== null) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
        return;
      }
      audio.volume = startVolume * (1 - t);
    }, 60);
  }, []);

  // Warp phase: preload the Earth module + textures, then swap in the space
  // scene while the screen is fully black so the cut is invisible.
  useEffect(() => {
    if (phase !== "warp") return;
    import("./EarthSequence");
    const id = setTimeout(() => setPhase("earth"), WARP_MS);
    return () => clearTimeout(id);
  }, [phase]);

  // Fade the music out when the visitor exits back to the landing page; the
  // click handler restarts it from the top on the next jump.
  useEffect(() => {
    if (phase === "idle") stopAudio(true);
  }, [phase, stopAudio]);

  // The Audio object isn't tied to the DOM, so it would keep playing across
  // a client-side navigation (e.g. the "booth" link) — fade it on unmount.
  // On pagehide (leaving the site, mobile back-swipe, bfcache freeze) timers
  // stop running, so cut it immediately instead of fading.
  useEffect(() => {
    const halt = () => stopAudio(false);
    window.addEventListener("pagehide", halt);
    return () => {
      window.removeEventListener("pagehide", halt);
      stopAudio(true);
    };
  }, [stopAudio]);

  // The flash holds full black until the earth scene reports its first
  // rendered frame (textures loaded), then snaps off — so the reveal always
  // lands on the fully assembled scene. Safety valve in case a texture stalls.
  useEffect(() => {
    if (phase !== "earth") {
      setRevealed(false);
      return;
    }
    const id = setTimeout(() => setRevealed(true), 5000);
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

      {/* Stays mounted through the earth phase so the blackout can
          snap off over the space scene instead of cutting away. */}
      {phase !== "idle" && (
        <div
          className={`plot-warp-flash${revealed ? " plot-warp-flash-out" : ""}`}
          aria-hidden="true"
        />
      )}

      {phase === "earth" && (
        <EarthSequence
          onReady={() => setRevealed(true)}
          onExit={() => setPhase("idle")}
        />
      )}

      <header className="stealth-header">
        <button
          type="button"
          className="stealth-wordmark"
          onClick={() => {
            stopAudio(true);
            setPhase("idle");
          }}
        >
          <Wordmark />
        </button>
        <div className="stealth-products">
          <a
            href="https://booth.storeybox.co"
            className="stealth-product stealth-product-link"
          >
            booth
          </a>
          <span className="stealth-product">home</span>
          <span className="stealth-product">locket</span>
          <span className="stealth-product">circles</span>
        </div>
      </header>

      <div
        className={`stealth-inner${phase !== "idle" ? " stealth-inner-hidden" : ""}`}
      >
        <h1 className="stealth-headline">
          infrastructure to preserve
          <br />
          human memory
        </h1>
        <p className="stealth-statement">
          every life holds a story worth remembering.
          <br />{" "}
          we&apos;re building a living archive to carry it forward.
        </p>
        <p
          className="stealth-plot"
          onMouseEnter={() => {
            setHoverZoom(true);
            ensureAudio();
          }}
          onMouseLeave={() => setHoverZoom(false)}
          onClick={() => {
            if (phase !== "idle") return;
            const audio = ensureAudio();
            audio.currentTime = 0;
            audio.volume = 1;
            void audio.play().catch(() => {});
            setPhase("warp");
          }}
        >
          for the plot
        </p>
      </div>
    </main>
  );
}
