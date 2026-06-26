import { StaggerText } from "@/components/motion/StaggerText";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: "left" | "center";
  variant?: "display" | "section";
  className?: string;
};

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  align = "left",
  variant = "section",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow && (
        <SplitReveal>
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-cyan uppercase">
            {eyebrow}
          </p>
        </SplitReveal>
      )}
      <SplitReveal delay={0.1}>
        <StaggerText
          text={title}
          as={variant === "display" ? "h2" : "h2"}
          mode="word"
          className={cn(
            "text-display font-bold text-text-primary",
            variant === "display"
              ? "text-4xl sm:text-5xl md:text-6xl"
              : "text-3xl sm:text-4xl",
            align === "center" && "justify-center",
          )}
        />
      </SplitReveal>
      {subtitle && (
        <SplitReveal delay={0.2}>
          <p
            className={cn(
              "mt-4 max-w-2xl text-text-muted",
              align === "center" && "mx-auto",
            )}
          >
            {subtitle}
          </p>
        </SplitReveal>
      )}
    </div>
  );
}
