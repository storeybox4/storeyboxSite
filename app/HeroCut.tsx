"use client";

import { useEffect, useRef, useState } from "react";

export function HeroCut() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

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
          className="hero-video"
          src="/assets/storeywebsite herocutv1.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <span className="hero-screen-badge">
          <span className="hero-screen-dot" />
          {muted ? "tap for sound" : "sound on"}
        </span>
      </button>
    </div>
  );
}
