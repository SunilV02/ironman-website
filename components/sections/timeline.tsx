"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Zap, Waves, Footprints, Timer, Trophy, Flame, MapPin, Bike, Crown
} from "lucide-react";
import { milestones } from "@/data/milestones";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";
import type { Milestone } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Zap, Waves, Footprints, Timer, Trophy, Flame, MapPin, Bike, Crown,
};

function MilestoneCard({ milestone, index }: { milestone: Milestone; index: number }) {
  const isLeft = index % 2 === 0;
  const Icon = iconMap[milestone.icon] || Zap;

  const statusColors = {
    completed: "#0066FF",
    active: "#FF4500",
    upcoming: "rgba(255,255,255,0.2)",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className={cn(
        "relative flex items-start gap-6 md:gap-12",
        isLeft ? "flex-row" : "flex-row-reverse",
        "md:w-[calc(50%-2rem)]",
        isLeft ? "md:ml-0 md:mr-auto md:pr-8" : "md:ml-auto md:mr-0 md:pl-8"
      )}
    >
      {/* Content card */}
      <div
        className={cn(
          "flex-1 group",
          milestone.status === "active" && "relative"
        )}
      >
        {milestone.status === "active" && (
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#FF4500]/20 to-[#0066FF]/10 -z-10 blur-sm" />
        )}
        <div
          className={cn(
            "rounded-2xl p-6 border transition-all duration-500",
            milestone.status === "completed"
              ? "bg-white/[0.02] border-white/[0.06] hover:border-[#0066FF]/30"
              : milestone.status === "active"
              ? "bg-[#FF4500]/5 border-[#FF4500]/20 hover:border-[#FF4500]/40"
              : "bg-white/[0.01] border-white/[0.04] hover:border-white/[0.08]"
          )}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background:
                  milestone.status === "completed"
                    ? "rgba(0,102,255,0.1)"
                    : milestone.status === "active"
                    ? "rgba(255,69,0,0.1)"
                    : "rgba(255,255,255,0.03)",
              }}
            >
              <Icon
                className="w-5 h-5"
                style={{ color: statusColors[milestone.status] }}
              />
            </div>
            <span
              className={cn(
                "text-[10px] uppercase tracking-widest px-3 py-1 rounded-full",
                milestone.status === "completed"
                  ? "text-[#0066FF] bg-[#0066FF]/10"
                  : milestone.status === "active"
                  ? "text-[#FF4500] bg-[#FF4500]/10 animate-pulse"
                  : "text-white/20 bg-white/5"
              )}
            >
              {milestone.status === "active" ? "Now" : milestone.status}
            </span>
          </div>

          {/* Title */}
          <h3
            className={cn(
              "text-xl font-bold mb-1",
              milestone.status === "upcoming" ? "text-white/40" : "text-white"
            )}
          >
            {milestone.title}
          </h3>
          <p className="text-xs text-white/30 tracking-wide mb-3">{milestone.subtitle}</p>
          <p
            className={cn(
              "text-sm leading-relaxed",
              milestone.status === "upcoming" ? "text-white/25" : "text-white/50"
            )}
          >
            {milestone.description}
          </p>

          {/* Stats */}
          {milestone.stats && milestone.stats.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
              {milestone.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[10px] text-white/25 uppercase tracking-wider">{stat.label}</p>
                  <p
                    className={cn(
                      "text-sm font-semibold mt-0.5",
                      milestone.status === "upcoming" ? "text-white/30" : "text-white/80"
                    )}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Date */}
          {(milestone.date || milestone.targetDate) && (
            <p className="text-[10px] text-white/20 mt-4 font-mono">
              {milestone.date || milestone.targetDate}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,102,255,0.04),transparent_60%)]" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <SectionLabel number="01" label="The Roadmap" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tight text-white leading-[0.95] mb-6">
            Every Step<br />
            <span className="text-white/20">Has a Purpose.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl leading-relaxed">
            From first swim to full IRONMAN. This is the map. This is the mission.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2 hidden md:block" />
          <motion.div
            className="absolute left-1/2 top-0 w-px bg-[#0066FF] -translate-x-1/2 hidden md:block origin-top"
            style={{ height: lineHeight }}
          />

          {/* Milestone cards */}
          <div className="flex flex-col gap-8 md:gap-0">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className="relative md:flex md:justify-center md:mb-16">
                {/* Center dot */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute left-1/2 top-6 -translate-x-1/2 z-10 hidden md:flex items-center justify-center"
                >
                  <div
                    className={cn(
                      "w-3 h-3 rounded-full border-2",
                      milestone.status === "completed"
                        ? "bg-[#0066FF] border-[#0066FF] shadow-[0_0_12px_#0066FF]"
                        : milestone.status === "active"
                        ? "bg-[#FF4500] border-[#FF4500] shadow-[0_0_12px_#FF4500] animate-pulse"
                        : "bg-[#080808] border-white/20"
                    )}
                  />
                </motion.div>
                <MilestoneCard milestone={milestone} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
