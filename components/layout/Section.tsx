import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  fullWidth?: boolean;
};

export function Section({
  children,
  id,
  className,
  containerClassName,
  fullWidth = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-[var(--section-padding)]", className)}
    >
      <div
        className={cn(
          !fullWidth && "mx-auto w-full max-w-[var(--content-max-width)] px-6",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
