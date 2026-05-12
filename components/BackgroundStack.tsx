"use client";

import GravityParticles from "@/components/GravityParticles";
import { StarField } from "@/components/StarField";

export default function BackgroundStack() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(30,64,175,0.42),transparent_28%),radial-gradient(circle_at_82%_24%,rgba(251,146,60,0.24),transparent_26%),radial-gradient(circle_at_50%_82%,rgba(11,18,32,0.95),transparent_42%),linear-gradient(135deg,#020203_0%,#06101d_48%,#0b1326_78%,#120b07_100%)]" />
      <div className="absolute inset-0 mix-blend-screen opacity-70 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_58%),radial-gradient(circle_at_30%_70%,rgba(30,64,175,0.12),transparent_20%),radial-gradient(circle_at_70%_35%,rgba(251,146,60,0.1),transparent_18%)]" />
      <div className="absolute inset-0">
        <GravityParticles particleCount={96} color="255, 205, 100" gravity={0.35} interactive />
      </div>
      <div className="absolute inset-0">
        <StarField />
      </div>
    </div>
  );
}