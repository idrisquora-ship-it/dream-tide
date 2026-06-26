import { cn } from "@/lib/utils";
import type { BackgroundVariant } from "@/lib/background-config";

type CssFallbackBackgroundProps = {
  variant: BackgroundVariant;
  reducedMotion?: boolean;
};

const variantGradients: Record<BackgroundVariant, string> = {
  home: "from-blue/20 via-purple/10 to-cyan/10",
  about: "from-purple/20 via-blue/5 to-transparent",
  projects: "from-blue/15 via-void to-purple/10",
  services: "from-cyan/10 via-void to-blue/15",
  contact: "from-cyan/15 via-purple/10 to-blue/10",
  default: "from-blue/10 to-purple/10",
};

export function CssFallbackBackground({
  variant,
  reducedMotion = false,
}: CssFallbackBackgroundProps) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-80",
          variantGradients[variant],
        )}
      />
      <div className="gradient-depth absolute inset-0" />
      {!reducedMotion && (
        <>
          <div className="absolute top-1/4 left-1/4 h-64 w-64 animate-pulse rounded-full bg-cyan/10 blur-3xl" />
          <div
            className="absolute right-1/4 bottom-1/3 h-48 w-48 animate-pulse rounded-full bg-purple/10 blur-3xl"
            style={{ animationDelay: "1.5s" }}
          />
          <div className="absolute inset-0 opacity-30">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-cyan/60"
                style={{
                  left: `${(i * 17) % 100}%`,
                  top: `${(i * 23) % 100}%`,
                  animation: `float ${4 + (i % 3)}s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
