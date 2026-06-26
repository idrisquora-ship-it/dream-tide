"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { useSceneStore } from "@/stores/sceneStore";

const LenisContext = createContext<Lenis | null>(null);

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const setScrollProgress = useSceneStore((s) => s.setScrollProgress);
  const setMouse = useSceneStore((s) => s.setMouse);

  useEffect(() => {
    if (reducedMotion) {
      setLenis(null);
      return;
    }

    registerGsapPlugins();

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.8,
    });

    lenisRef.current = instance;
    setLenis(instance);

    const onScroll = () => {
      ScrollTrigger.update();
      const limit = instance.limit;
      setScrollProgress(limit > 0 ? instance.scroll / limit : 0);
    };

    instance.on("scroll", onScroll);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onMouseMove = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      gsap.ticker.remove(raf);
      instance.off("scroll", onScroll);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
      setScrollProgress(0);
    };
  }, [reducedMotion, setScrollProgress, setMouse]);

  useEffect(() => {
    const instance = lenisRef.current;
    if (!instance) return;

    instance.scrollTo(0, { immediate: true });
    const timeout = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
