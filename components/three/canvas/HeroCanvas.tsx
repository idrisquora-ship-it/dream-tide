"use client";

import dynamic from "next/dynamic";

const HeroCanvasInner = dynamic(
  () => import("./HeroCanvasInner").then((m) => m.HeroCanvasInner),
  { ssr: false },
);

export function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <HeroCanvasInner />
    </div>
  );
}
