"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { CssFallbackBackground } from "@/components/background/CssFallbackBackground";
import { NoiseOverlay } from "@/components/background/NoiseOverlay";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import {
  getBackgroundLayers,
  getCssFallbackVariant,
} from "@/lib/background-config";
import { usePerfStore } from "@/stores/perfStore";

const WebGLBackground = dynamic(
  () =>
    import("@/components/background/WebGLBackground").then(
      (mod) => mod.WebGLBackground,
    ),
  { ssr: false },
);

export function LivingBackground() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const tier = usePerfStore((s) => s.tier);
  const layers = getBackgroundLayers(pathname);
  const cssVariant = getCssFallbackVariant(pathname);

  const useCssOnly =
    reducedMotion || !webglSupported || tier === "low";

  return (
    <>
      {useCssOnly ? (
        <CssFallbackBackground
          variant={cssVariant}
          reducedMotion={reducedMotion}
        />
      ) : (
        <Suspense fallback={<CssFallbackBackground variant={cssVariant} />}>
          <WebGLBackground layers={layers} pathname={pathname} />
        </Suspense>
      )}
      {!reducedMotion && <NoiseOverlay />}
    </>
  );
}
