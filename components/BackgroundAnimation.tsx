"use client";

import { StarField } from "./StarField";

export function BackgroundAnimation() {
  return (
    <StarField
      stars={200}
      speed={4}
      spread={8}
      focal={1.5}
      twinkle={0.3}
      trail={0.85}
      size={1}
      fadeInRange={4}
      reverseFly={false}
      followCursor={false}
      background="transparent"
      starColor="#ff8533"
    />
  );
}
