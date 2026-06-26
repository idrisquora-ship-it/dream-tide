"use client";

import { useEffect, useState } from "react";
import { usePerfStore } from "@/stores/perfStore";

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);
  const setWebglSupported = usePerfStore((s) => s.setWebglSupported);

  useEffect(() => {
    const ok = detectWebGL();
    setSupported(ok);
    setWebglSupported(ok);
  }, [setWebglSupported]);

  return supported;
}
