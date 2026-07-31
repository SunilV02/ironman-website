"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Target, Bike, Dumbbell, Globe, ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";

const futureRaces = [
  { name: "Ronde van Vlaanderen", location: "Belgium", date: "Apr 2027", type: "Cycling", km: 272 },
  { name: "IRONMAN Hamburg", location: "Germany", date: "Jun 2027", type: "Full IRONMAN", km: 226 },
  { name: "Ride the Alps", location: "Switzerland", date: "Aug 2027", type: "Cycling Gran Fondo", km: 180 },
];

const goals = [
  { icon: Bike, title: "Cycle to Work", description: "Daily commutes on two wheels. Every km builds the base." },
  { icon: Target, title: "Sub-5hr 70.3", description: "Goa is training. Germany is performance." },
  { icon: Dumbbell, title: "Strength & Conditioning", description: "Year-round structured training plan with a coach." },
  { icon: Globe, title: "European Race Calendar", description: "Ronde. L'Etape. Tour of Flanders. The bucket list." },
];

// SVG Map of Germany with a pin
function GermanyMap() {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Simplified Germany silhouette */}
      <svg viewBox="0 0 300 380" className="w-full opacity-30" fill="none">
        <path
          d="M150 20 L180 30 L200 20 L220 35 L230 60 L250 70 L260 95 L245 115 L255 140 L240 160 L250 185 L235 200 L240 220 L225 240 L230 265 L210 280 L195 300 L175 310 L155 330 L140 320 L120 330 L105 315 L85 305 L70 285 L75 265 L60 245 L70 225 L60 200 L75 185 L65 165 L80 150 L65 130 L80 110 L70 85 L90 70 L95 45 L115 35 Z"
          stroke="#0066FF"
          strokeWidth="1.5"
          fill="rgba(0,102,255,0.05)"
        />
        {/* Pin for Munich/Frankfurt area */}
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="160" cy="190" r="6" fill="#0066FF" className="shadow-[0_0_12px_#0066FF]" />
          <circle cx="160" cy="190" r="12" fill="#0066FF" fillOpacity="0.2" />
          <motion.circle
            cx="160" cy="190" r="20"
            stroke="#0066FF"
            strokeWidth="1"
            fill="none"
            animate={{ r: [20, 35], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
      </svg>

      {/* Location label */}
      <motion.div
        className="absolute top-[52%] right-[10%] bg-[#080808] border border-[#0066FF]/30 rounded-xl px-3 py-2"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-xs font-semibold text-white">Frankfurt</p>
        <p className="text-[10px] text-[#0066FF]">Target Base</p>
      </motion.div>
    </div>
  );
}

export function GermanySection() {
  return (
    <section id="germany" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(0,102,255,0.05),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel number="04" label="Next Chapter" />

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          {/* Left — text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tight text-white leading-[0.95] mb-8"
            >
              Germany.<br />
              <span className="text-white/20">The Next Level.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-4 text-white/50 text-base leading-relaxed mb-10"
            >
              <p>
                After Goa, the story doesn&apos;t end. It evolves. Germany offers what India can&apos;t yet —
                world-class cycling infrastructure, Alpine climbs, and a race calendar that reads like a bucket list.
              </p>
              <p>
                The plan: relocate, find a club, get a coach, and attack the European triathlon and cycling circuit
                with everything built up over the previous two years.
              </p>
            </motion.div>

            {/* Target date badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20"
            >
              <Calendar className="w-4 h-4 text-[#0066FF]" />
              <span className="text-sm text-white/70">Target: <strong className="text-white">June 2026</strong></span>
            </motion.div>
          </div>

          {/* Right — map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.1),transparent_60%)] rounded-3xl" />
            <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8">
              <GermanyMap />
            </div>
          </motion.div>
        </div>

        {/* Goals grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {goals.map((goal, i) => {
            const Icon = goal.icon;
            return (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-[#0066FF]/20 hover:bg-[#0066FF]/[0.02] transition-all duration-400"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0066FF]/10 flex items-center justify-center mb-4">
                  <Icon className="w-4 h-4 text-[#0066FF]" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{goal.title}</h3>
                <p className="text-xs text-white/35 leading-relaxed">{goal.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Future races */}
        <div>
          <p className="text-xs text-white/25 tracking-[0.3em] uppercase mb-8">Target Races</p>
          <div className="space-y-3">
            {futureRaces.map((race, i) => (
              <motion.div
                key={race.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.12] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0066FF]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#0066FF]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{race.name}</p>
                    <p className="text-xs text-white/30">{race.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-white/60 font-medium">{race.type}</p>
                    <p className="text-xs text-white/25">{race.km}km</p>
                  </div>
                  <span className="text-xs font-mono text-white/40">{race.date}</span>
                  <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
