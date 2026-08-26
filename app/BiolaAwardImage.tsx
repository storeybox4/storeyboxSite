"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function BiolaAwardImage() {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const imageNode = imageRef.current;

    if (!imageNode) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsRevealed(entry.intersectionRatio >= 0.65);
      },
      { threshold: [0, 0.65, 1] },
    );

    observer.observe(imageNode);

    return () => observer.disconnect();
  }, []);

  return (
    <Image
      ref={imageRef}
      src="/assets/biola-impact-award.png"
      alt="Biola University Impact Award check for storeybox.co for contributing to positive change in the campus community"
      width={1770}
      height={889}
      sizes="(max-width: 560px) calc(100vw - 48px), 340px"
      className={`location-award-image${isRevealed ? " is-revealed" : ""}`}
    />
  );
}
