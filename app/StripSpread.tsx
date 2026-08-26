"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef } from "react";

const STRIPS = [
  {
    id: "women",
    src: "/assets/strip-women.png",
    alt: "storeybox booth photo strip: scan for video, four session photos and prompts",
    stack: { x: -6, y: 6, rot: -4, sc: 0.91, z: 2 },
    spread: { x: -0.34, y: -0.08, rot: -6, sc: 1, z: 1 },
  },
  {
    id: "prompts",
    src: "/assets/strip-prompts.png",
    alt: "storeybox booth photo strip with conversation prompts and QR to scan for video",
    stack: { x: 0, y: -4, rot: 1, sc: 0.93, z: 3 },
    spread: { x: 0, y: 0.05, rot: 0, sc: 1, z: 3 },
  },
  {
    id: "men",
    src: "/assets/strip-men.png",
    alt: "storeybox booth photo strip sample with QR and interview frames",
    stack: { x: 12, y: 10, rot: 8, sc: 0.85, z: 1 },
    spread: { x: 0.34, y: 0.12, rot: 6, sc: 1, z: 2 },
  },
] as const;

export function StripSpread() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageWidthRef = useRef(0);
  const reduceMotionRef = useRef(false);
  const isSpreadRef = useRef(false);

  const applyLayout = useCallback(() => {
    const stageW = stageWidthRef.current;
    if (!stageW) return;

    STRIPS.forEach((strip, i) => {
      const node = cardRefs.current[i];
      if (!node) return;

      const pose = isSpreadRef.current || reduceMotionRef.current
        ? strip.spread
        : strip.stack;
      const tx = isSpreadRef.current || reduceMotionRef.current
        ? pose.x * stageW
        : pose.x;
      const ty = isSpreadRef.current || reduceMotionRef.current
        ? pose.y * stageW
        : pose.y;

      node.style.transform = `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), 0) rotate(${pose.rot}deg) scale(${pose.sc})`;
      node.style.zIndex = String(pose.z);
    });
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const root = rootRef.current;
    const updateStageWidth = () => {
      stageWidthRef.current = stage?.clientWidth ?? 0;
    };

    const reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = reduceMotionMq.matches;
    updateStageWidth();
    const ro = new ResizeObserver(() => {
      updateStageWidth();
      applyLayout();
    });
    if (stage) ro.observe(stage);
    if (root) ro.observe(root);

    const io = new IntersectionObserver(
      ([entry]) => {
        const shouldSpread =
          reduceMotionRef.current ||
          (entry?.isIntersecting ?? false) &&
            (entry?.intersectionRatio ?? 0) >= 0.25;

        if (shouldSpread === isSpreadRef.current) return;
        isSpreadRef.current = shouldSpread;
        applyLayout();
      },
      {
        threshold: [0, 0.25, 1],
        rootMargin: "0px 0px -8% 0px",
      },
    );
    if (root) io.observe(root);

    const onReduceMotionChange = (event: MediaQueryListEvent) => {
      reduceMotionRef.current = event.matches;
      if (event.matches) {
        isSpreadRef.current = true;
      }
      applyLayout();
    };

    if (reduceMotionMq.addEventListener) {
      reduceMotionMq.addEventListener("change", onReduceMotionChange);
    } else {
      reduceMotionMq.addListener(onReduceMotionChange);
    }

    applyLayout();

    return () => {
      ro.disconnect();
      io.disconnect();
      if (reduceMotionMq.removeEventListener) {
        reduceMotionMq.removeEventListener("change", onReduceMotionChange);
      } else {
        reduceMotionMq.removeListener(onReduceMotionChange);
      }
    };
  }, [applyLayout]);

  return (
    <div className="strip-fan" ref={rootRef}>
      <div className="strip-fan-stage" ref={stageRef}>
        {STRIPS.map((strip, i) => (
          <div
            key={strip.id}
            ref={(node) => {
              cardRefs.current[i] = node;
            }}
            className="strip-fan-card photo-strip"
          >
            <Image
              src={strip.src}
              alt={strip.alt}
              width={341}
              height={1024}
              sizes="(max-width: 900px) 28vw, 17vw"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
