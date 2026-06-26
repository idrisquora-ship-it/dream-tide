import { CountUp } from "@/components/motion/CountUp";
import { cn } from "@/lib/utils";

type StatCounterProps = {
  value: number;
  label: string;
  suffix?: string;
  className?: string;
};

export function StatCounter({
  value,
  label,
  suffix,
  className,
}: StatCounterProps) {
  return (
    <div className={cn("text-center", className)}>
      <CountUp
        value={value}
        suffix={suffix}
        className="text-display block text-4xl font-bold text-text-primary sm:text-5xl"
      />
      <p className="mt-2 font-mono text-xs tracking-wider text-text-muted uppercase">
        {label}
      </p>
    </div>
  );
}
