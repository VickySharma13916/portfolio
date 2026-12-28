"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!canHover || prefersReduced) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let isProject = false;
    let isHidden = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const inInput = Boolean(
        target.closest("input, textarea, select, [contenteditable='true']")
      );
      isHidden = inInput;

      isProject = Boolean(target.closest("[data-cursor='project']"));
    };

    const onMouseLeave = () => {
      isHidden = true;
    };

    const render = () => {
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;

      // Crisp 6px solid dot when idle, shrinks away when ring is active
      const dotScale = isHidden ? 0 : isProject ? 0 : 1;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      dot.style.opacity = isHidden || isProject ? "0" : "0.9";

      // Native-resolution ring scaled from 0 -> 1 so border & text stay razor-sharp
      const ringScale = isHidden ? 0 : isProject ? 1 : 0.4;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.opacity = isHidden ? "0" : isProject ? "1" : "0";

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-1.5 w-1.5 rounded-full bg-accent transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-accent/90 bg-obsidian/70 backdrop-blur-[2px] transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0 }}
      >
        <span className="font-mono text-[8px] font-medium uppercase tracking-[0.14em] text-ink">
          View
        </span>
      </div>
    </>
  );
}
