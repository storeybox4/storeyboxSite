"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

export function HeroCut() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [isReady, setIsReady] = useState(false);

  preload("/assets/hero-poster.jpg", { as: "image", fetchPriority: "high" });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // The video may have buffered its first frame before hydration.
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      setIsReady(true);
    }

    video.muted = muted;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Mobile browsers may delay playback until enough data is buffered.
      });
    }
  }, [muted]);

  const toggleMuted = async () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);

    try {
      await video.play();
    } catch {
      // If playback is interrupted, keep the UI responsive and let the user tap again.
    }
  };

  return (
    <div className="hero-screen-shell">
      <button
        type="button"
        className="hero-screen"
        onClick={toggleMuted}
        aria-pressed={!muted}
        aria-label={muted ? "unmute video" : "mute video"}
      >
        <video
          ref={videoRef}
          className={`hero-video${isReady ? " is-ready" : ""}`}
          src="/assets/webherouv3.mp4"
          poster="/assets/hero-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsReady(true)}
        />
        <span className="hero-screen-badge">
          <span className="hero-screen-dot" />
          {muted ? "tap for sound" : "sound on"}
        </span>
      </button>
    </div>
  );
}
