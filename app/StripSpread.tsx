"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef } from "react";

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const STRIPS = [
  {
    id: "women",
    src: "/assets/strip-women.png",
    alt: "storeybox photo strip: scan for video, four session photos and prompts",
    stack: { x: -6, y: 6, rot: -4, sc: 0.91, z: 2 },
    spread: { x: -0.34, y: -0.08, rot: -6, sc: 1, z: 1 },
  },
  {
    id: "prompts",
    src: "/assets/strip-prompts.png",
    alt: "storeybox photo strip with conversation prompts and QR to scan for video",
    stack: { x: 0, y: -4, rot: 1, sc: 0.93, z: 3 },
    spread: { x: 0, y: 0.05, rot: 0, sc: 1, z: 3 },
  },
  {
    id: "men",
    src: "/assets/strip-men.png",
    alt: "storeybox photo strip sample with QR and interview frames",
    stack: { x: 12, y: 10, rot: 8, sc: 0.85, z: 1 },
    spread: { x: 0.34, y: 0.12, rot: 6, sc: 1, z: 2 },
  },
] as const;

export function StripSpread() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number>(0);
  const visibleRef = useRef(false);

  const applyFrame = useCallback(() => {
    const el = rootRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;

    const vh = window.innerHeight;
    const rect = el.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const start = vh * 0.92;
    const end = vh * 0.5;
    let raw = (start - center) / (start - end);
    raw = Math.max(0, Math.min(1, raw));

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pRaw = reduceMotion ? 1 : raw;
    const p = easeOutCubic(pRaw);
    const stageW = stage.getBoundingClientRect().width || stage.offsetWidth;

    if (!stageW) return;

    STRIPS.forEach((strip, i) => {
      const node = cardRefs.current[i];
      if (!node) return;

      const sx = strip.stack.x;
      const sy = strip.stack.y;
      const sr = strip.stack.rot;
      const ss = strip.stack.sc;
      const ex = strip.spread.x * stageW;
      const ey = strip.spread.y * stageW;
      const er = strip.spread.rot;
      const es = strip.spread.sc;
      const tx = lerp(sx, ex, p);
      const ty = lerp(sy, ey, p);
      const rot = lerp(sr, er, p);
      const sc = lerp(ss, es, p);
      const z = Math.round(lerp(strip.stack.z, strip.spread.z, p));

      node.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`;
      node.style.zIndex = String(z);
    });
  }, []);

  useLayoutEffect(() => {
    const schedule = () => {
      if (!visibleRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(applyFrame);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);

    const root = rootRef.current;
    const stage = stageRef.current;
    const ro = new ResizeObserver(schedule);
    if (root) ro.observe(root);
    if (stage) ro.observe(stage);

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry?.isIntersecting ?? false;
        schedule();
      },
      {
        threshold: [0, 0.15, 0.35, 0.6, 1],
        rootMargin: "20% 0px 20% 0px",
      },
    );
    if (root) io.observe(root);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = schedule;
    if (mq.addEventListener) mq.addEventListener("change", onMq);
    else mq.addListener(onMq);

    visibleRef.current = true;
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      ro.disconnect();
      io.disconnect();
      if (mq.removeEventListener) mq.removeEventListener("change", onMq);
      else mq.removeListener(onMq);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [applyFrame]);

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
