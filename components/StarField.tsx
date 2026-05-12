"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  tw: number;
}

export function StarField({
  stars = 380,
  speed = 3,
  spread = 6,
  focal = 1.2,
  twinkle = 0.28,
  trail = 0.75,
  size = 2.6,
  fadeInRange = 4,
  reverseFly = false,
  followCursor = false,
  starColor = "#ff8533",
}: {
  stars?: number;
  speed?: number;
  spread?: number;
  focal?: number;
  twinkle?: number;
  trail?: number;
  size?: number;
  fadeInRange?: number;
  reverseFly?: boolean;
  followCursor?: boolean;
  background?: string;
  starColor?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    // Set canvas size
    const setCanvasSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      ctx.scale(dpr, dpr);
    };

    setCanvasSize();
    window.addEventListener("resize", setCanvasSize);

    // Star utilities
    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), max);

    const createStar = (): Star => ({
      x: (Math.random() - 0.5) * spread,
      y: (Math.random() - 0.5) * spread,
      z: Math.random(),
      tw: Math.random() * Math.PI * 2,
    });

    // Initialize stars
    const starsArray: Star[] = Array(stars)
      .fill(null)
      .map(() => createStar());

    let mouseX = 0.5;
    let mouseY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };

    if (followCursor) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    // Animation loop
    let animationFrameId: number;

    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      ctx.fillStyle = starColor;

      const centerX = followCursor ? mouseX * width : width / 2;
      const centerY = followCursor ? mouseY * height : height / 2;

      for (let i = 0; i < starsArray.length; i++) {
        const star = starsArray[i];

        // Update star depth
        const speedVal = clamp(speed, 0, 10);
        star.z += reverseFly ? speedVal * 0.002 : -speedVal * 0.002;

        // Reset star if out of view
        if (star.z <= 0 || star.z > 1) {
          starsArray[i] = createStar();
          continue;
        }

        // Calculate position
        const focalVal = clamp(focal, 0.01, 10);
        const depth = star.z * focalVal + 0.001;

        const x = centerX + (star.x / depth) * width;
        const y = centerY + (star.y / depth) * height;

        // Update twinkle
        star.tw += clamp(twinkle, 0, 1) * 0.05;

        // Calculate alpha and size
        const fadeInRangeVal = clamp(fadeInRange, 0.1, 10);
        const alpha = Math.max(0, 1 - star.z / fadeInRangeVal);

        const sizeVal = clamp(size, 0.1, 5);
        const radius =
          sizeVal *
          (1 - star.z) *
          (1 + Math.sin(star.tw) * clamp(twinkle, 0, 1));
        const visibleRadius = Math.max(0.6, radius);

        // Draw star
        ctx.globalAlpha = Math.max(0.18, alpha);
        ctx.shadowColor = starColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, visibleRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setCanvasSize);
      if (followCursor) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [stars, speed, spread, focal, twinkle, trail, size, fadeInRange, reverseFly, followCursor, starColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.95,
        mixBlendMode: "screen",
      }}
    />
  );
}
