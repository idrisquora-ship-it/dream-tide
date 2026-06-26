import { cn } from "@/lib/utils";

type BadgeVariant = "tech" | "status";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  variant?: BadgeVariant;
};

export function Badge({ children, className, variant = "tech" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-mono text-xs tracking-wide",
        variant === "tech" &&
          "border border-cyan/20 bg-cyan/10 text-cyan",
        variant === "status" &&
          "border border-purple/20 bg-purple/10 text-purple",
        className,
      )}
    >
      {children}
    </span>
  );
}
