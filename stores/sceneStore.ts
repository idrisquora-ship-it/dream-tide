import { create } from "zustand";

interface MousePosition {
  x: number;
  y: number;
}

interface SceneStore {
  scrollProgress: number;
  mouse: MousePosition;
  setScrollProgress: (progress: number) => void;
  setMouse: (mouse: MousePosition) => void;
}

export const useSceneStore = create<SceneStore>((set) => ({
  scrollProgress: 0,
  mouse: { x: 0, y: 0 },
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setMouse: (mouse) => set({ mouse }),
}));
