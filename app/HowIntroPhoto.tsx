"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function HowIntroPhoto() {
  const photoRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const photoNode = photoRef.current;

    if (!photoNode) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsRevealed(entry.intersectionRatio >= 0.75);
      },
      {
        threshold: [0, 0.75, 1],
      },
    );

    observer.observe(photoNode);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="how-intro-photo">
      <div
        ref={photoRef}
        className={`how-intro-photo-stack${isRevealed ? " is-revealed" : ""}`}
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
