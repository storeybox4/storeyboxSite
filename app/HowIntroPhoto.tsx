"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function HowIntroPhoto() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const syncVisibility = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const navOffset = 116;
      const bottomOffset = 24;
      const fullyVisible =
        rect.top >= navOffset && rect.bottom <= vh - bottomOffset;

      setIsVisible(fullyVisible);
    };

    const schedule = () => {
      requestAnimationFrame(syncVisibility);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="how-intro-photo" ref={rootRef}>
      <div
        className={`how-intro-photo-stack${isVisible ? " is-visible" : ""}`}
        aria-label="Photo with playful illustration revealed on scroll"
      >
        <Image
          src="/assets/how-conversation.png"
          alt="Person smiling while holding a microphone in a warm outdoor setting"
          width={1024}
          height={768}
          sizes="(max-width: 900px) 100vw, min(520px, 48vw)"
          className="how-intro-photo-img how-intro-photo-img-base"
        />
        <div className="how-intro-photo-hover-layer" aria-hidden="true">
          <Image
            src="/assets/how-conversation-doodles-overlay.png"
            alt=""
            width={1024}
            height={768}
            sizes="(max-width: 900px) 100vw, min(520px, 48vw)"
            className="how-intro-photo-img"
          />
        </div>
      </div>
    </div>
  );
}
