"use client"; // Required if you are using Next.js App Router

import { useCallback, useEffect } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

export default function StarfieldBackground() {
  useEffect(() => {
    console.log("StarfieldBackground component mounted");
  }, []);

  const particlesInit = useCallback(async (engine: Engine) => {
    console.log("Particles initializing...");
    await loadSlim(engine);
    console.log("Particles loaded successfully");
  }, []);

  return (
    <Particles
      id="tsparticles-starfield"
      init={particlesInit}
      options={{
        background: {
          color: { value: "transparent" }, // Set to transparent so your existing CSS background shows
        },
        fpsLimit: 60,
        particles: {
          // THIS IS WHERE YOU CUSTOMIZE THE DOT COLOR
          color: {
            value: ["#ffffff"], // Changed to white for visibility
          },
          links: {
            enable: false, // Crucial: Turns off the connecting lines
          },
          move: {
            enable: true,
            speed: { min: 0.1, max: 0.5 }, // Very slow drifting motion
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "out" }, // Stars disappear off edge and reappear
          },
          number: {
            density: { enable: true, area: 800 },
            value: 200, // Increased from 150 for more visible particles
          },
          opacity: {
            value: { min: 0.3, max: 1 }, // Increased minimum from 0.1 to 0.3 for better visibility
            animation: {
              enable: true,
              speed: 1,
              sync: false, // Creates the random "twinkling" effect
            },
          },
          size: {
            value: { min: 1, max: 3 }, // Increased from 0.5-2.5 to 1-3 for better visibility
          },
        },
        detectRetina: true,
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 2, // Starfield visible on top of gradients, behind content
        pointerEvents: "none", // Ensures it doesn't block clicks on your buttons
      }}
    />
  );
}
