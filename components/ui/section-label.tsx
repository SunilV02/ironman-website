"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  number: string;
  label: string;
  className?: string;
}

export function SectionLabel({ number, label, className }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={cn("flex items-center gap-3 mb-8", className)}
    >
      <span className="text-[#0066FF] text-xs font-mono tracking-widest">{number}</span>
      <div className="w-8 h-px bg-[#0066FF]/50" />
      <span className="text-white/40 text-xs tracking-[0.2em] uppercase">{label}</span>
    </motion.div>
  );
}
