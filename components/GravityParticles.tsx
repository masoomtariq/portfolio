"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  particleCount?: number;
  color?: string; // expected as "R, G, B" e.g. "244, 140, 6"
  gravity?: number; // controls vertical drift magnitude
  interactive?: boolean;
};

export default function GravityParticles({
  particleCount = 80,
  color = "244, 140, 6",
  gravity = 0.28,
  interactive = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mobileBreakpoint = 640; // px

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
      const px = Math.random() * w;
      const py = Math.random() * h;
      const isMobile = w < mobileBreakpoint;
      // horizontal drift: slower on mobile
      const vx = (Math.random() - 0.5) * (isMobile ? 0.14 : 0.28);
      // vertical drift amplitude scaled by gravity and reduced on mobile
      const vy = (Math.random() - 0.5) * gravity * (isMobile ? 0.6 : 1.0);
      // smaller particles on mobile
      const size = (Math.random() * 2.6 + 0.8) * (isMobile ? 0.5 : 0.72);
      const alpha = Math.random() * (isMobile ? 0.4 : 0.45) + 0.35;
      return { x: px, y: py, vx, vy, size, alpha };
    };

    const initParticles = (count: number) => {
      particles.length = 0;
      for (let i = 0; i < count; i++) particles.push(makeParticle());
    };

    const calcCount = () => {
      const isMobile = window.innerWidth < mobileBreakpoint;
      return isMobile ? Math.max(6, Math.floor(particleCount * 0.35)) : particleCount;
    };

    // Mouse repel
    const mouse = { x: -9999, y: -9999, radius: Math.min(160, Math.max(100, Math.min(window.innerWidth, window.innerHeight) * 0.12)) };
    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onResize = () => {
      resize();
      initParticles(calcCount());
    };

    if (interactive) window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    window.addEventListener("resize", onResize);

    resize();
    initParticles(calcCount());

    let raf = 0;
    let lastTime = performance.now();

    const step = (t: number) => {
      const dt = t - lastTime;
      if (dt < 8) {
        raf = requestAnimationFrame(step);
        return;
      }
      lastTime = t;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);

        const mobileNow = w < mobileBreakpoint;
        p.vy += Math.sin((t + i * 17) * (mobileNow ? 0.00045 : 0.00045)) * (mobileNow ? 0.003 : 0.008);

        if (p.x < 0) p.x += w;
        else if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        else if (p.y > h) p.y -= h;

        if (interactive && mouse.x !== -9999) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0.0001) {
            const force = (1 - dist / mouse.radius) * (mobileNow ? 0.45 : 0.6);
            const pushStrength = mobileNow ? 1.8 : 3;
            p.x += (dx / dist) * force * pushStrength;
            p.y += (dy / dist) * force * pushStrength;
          }
        }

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
      if (interactive) window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [particleCount, color, gravity, interactive]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden />;
}
