import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "chat";
};

export function GlassPanel({
  children,
  className,
  variant = "default",
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "glass rounded-[var(--radius-card-lg)]",
        variant === "chat" && "rounded-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
