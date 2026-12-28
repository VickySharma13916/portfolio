"use client";

import { useEffect, useRef } from "react";

export function CoordinateGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const smooth = { x: -9999, y: -9999 };
    const GRID = 64;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Base architectural grid hairlines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += GRID) {
        const px = x + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = 0; y <= height; y += GRID) {
        const py = y + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // Subtle crosshair ticks at intersections near pointer
      if (pointer.active && !prefersReduced) {
        const radius = 220;
        const startX = Math.max(0, Math.floor((smooth.x - radius) / GRID) * GRID);
        const endX = Math.min(width, Math.ceil((smooth.x + radius) / GRID) * GRID);
        const startY = Math.max(0, Math.floor((smooth.y - radius) / GRID) * GRID);
        const endY = Math.min(height, Math.ceil((smooth.y + radius) / GRID) * GRID);

        for (let x = startX; x <= endX; x += GRID) {
          for (let y = startY; y <= endY; y += GRID) {
            const dx = x - smooth.x;
            const dy = y - smooth.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const t = 1 - dist / radius;
              const alpha = t * t * 0.48;
              ctx.strokeStyle =
                dist < 88
                  ? `rgba(255, 77, 45, ${alpha})`
                  : `rgba(237, 237, 236, ${alpha * 0.65})`;
              ctx.beginPath();
              ctx.moveTo(x - 4, y + 0.5);
              ctx.lineTo(x + 5, y + 0.5);
              ctx.moveTo(x + 0.5, y - 4);
              ctx.lineTo(x + 0.5, y + 5);
              ctx.stroke();
            }
          }
        }

        // Quiet coordinate readout anchored to pointer
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = "rgba(142, 142, 147, 0.42)";
        ctx.fillText(
          `${Math.round(smooth.x)}, ${Math.round(smooth.y)}`,
          smooth.x + 14,
          smooth.y - 10
        );
      }
    };

    const loop = () => {
      if (!pointer.active) return;
      smooth.x += (pointer.x - smooth.x) * 0.14;
      smooth.y += (pointer.y - smooth.y) * 0.14;
      draw();
      rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (!pointer.active) {
        smooth.x = pointer.x;
        smooth.y = pointer.y;
        pointer.active = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      cancelAnimationFrame(rafId);
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove, { passive: true });
    parent?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
