"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  particleCount?: number;
  color?: string; // expected as "R, G, B" e.g. "244, 140, 6"
  gravity?: number; // controls vertical drift magnitude
  interactive?: boolean;
};

export default function GravityParticles({
  particleCount = 120,
  color = "244, 140, 6",
  gravity = 0.4,
  interactive = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Cap DPR to avoid huge render cost on very high DPI screens
    const getDPR = () => Math.min(window.devicePixelRatio || 1, 1.5);

    let w = 0;
    let h = 0;
    let dpr = getDPR();

    const resize = () => {
      dpr = getDPR();
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Simple particle structure
    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
    };

    const particles: P[] = [];

    const makeParticle = (): P => {
      // Distribute across screen
      const px = Math.random() * w;
      const py = Math.random() * h;
      // gentle horizontal drift
      const vx = (Math.random() - 0.5) * 0.6; 
      // gravity controls vertical drift amplitude; center around 0 so they move both ways
      const vy = (Math.random() - 0.5) * gravity * 1.5;
      const size = Math.random() * 2.6 + 0.8;
      const alpha = Math.random() * 0.5 + 0.4;
      return { x: px, y: py, vx, vy, size, alpha };
    };

    const initParticles = (count: number) => {
      particles.length = 0;
      for (let i = 0; i < count; i++) particles.push(makeParticle());
    };

    // Mouse repel
    const mouse = { x: -9999, y: -9999, radius: Math.min(160, Math.max(100, Math.min(w, h) * 0.12)) };
    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    if (interactive) window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    window.addEventListener("resize", resize);

    resize();
    initParticles(particleCount);

    let raf = 0;
    let lastTime = performance.now();

    // We allow a lightweight frame-skipping if the tab is slow
    const FRAME_SKIP_MS = 16; // aim ~60fps but allow skipping

    const step = (t: number) => {
      const dt = t - lastTime;
      if (dt < 8) {
        raf = requestAnimationFrame(step);
        return;
      }
      lastTime = t;

      // Clear
      ctx.clearRect(0, 0, w, h);

      // Draw each particle
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Update position
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);

        // small pseudo-gravity oscillation to simulate gentle float
        p.vy += Math.sin((t + i * 17) * 0.0005) * 0.02;

        // Wrap around
        if (p.x < 0) p.x += w;
        else if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        else if (p.y > h) p.y -= h;

        // Mouse repel
        if (interactive && mouse.x !== -9999) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0.0001) {
            const force = (1 - dist / mouse.radius) * 0.85;
            // push particle away
            p.x += (dx / dist) * force * 6;
            p.y += (dy / dist) * force * 6;
          }
        }

        // Draw
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", resize);
    };
  }, [particleCount, color, gravity, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden
    />
  );
}
