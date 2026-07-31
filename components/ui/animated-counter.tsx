"use client";

import { useInView } from "@/hooks/use-in-view";
import { useCounter } from "@/hooks/use-counter";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  duration = 2000,
}: AnimatedCounterProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const target = decimals > 0 ? Math.round(value * Math.pow(10, decimals)) : value;
  const count = useCounter(target, duration, inView);
  const display = decimals > 0 ? (count / Math.pow(10, decimals)).toFixed(decimals) : count;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}{display}{suffix}
    </span>
  );
}
