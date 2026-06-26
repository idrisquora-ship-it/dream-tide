export type BackgroundLayer =
  | "particleField"
  | "energyWaves"
  | "starfield"
  | "animatedGrid"
  | "nebulaFog"
  | "galaxy";

export type BackgroundVariant =
  | "home"
  | "about"
  | "projects"
  | "services"
  | "contact"
  | "default";

export const routeBackgrounds: Record<string, BackgroundLayer[]> = {
  "/": ["starfield", "energyWaves"],
  "/about": ["nebulaFog", "animatedGrid"],
  "/projects": ["starfield", "animatedGrid"],
  "/services": ["animatedGrid", "energyWaves"],
  "/contact": ["particleField", "starfield"],
};

export function getBackgroundLayers(pathname: string): BackgroundLayer[] {
  return routeBackgrounds[pathname] ?? routeBackgrounds["/"];
}

export function getCssFallbackVariant(pathname: string): BackgroundVariant {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/contact")) return "contact";
  return "default";
}
