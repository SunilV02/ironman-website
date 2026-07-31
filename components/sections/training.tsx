"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";
import { Activity, Waves, Bike, Footprints, Flame, TrendingUp, Clock, Mountain } from "lucide-react";
import { recentActivities, weeklyData, trainingStats, monthlyCalendar } from "@/data/strava";
import { SectionLabel } from "@/components/ui/section-label";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { cn } from "@/lib/utils";
import { formatDuration, formatDistance } from "@/lib/utils";

const activityColors: Record<string, string> = {
  Run: "#FF4500",
  Ride: "#0066FF",
  Swim: "#00BFFF",
  WeightTraining: "#9333EA",
};

const activityIcons: Record<string, React.ElementType> = {
  Run: Footprints,
  Ride: Bike,
  Swim: Waves,
  WeightTraining: Activity,
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-white/50 text-xs mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-white/70 capitalize">{p.name}</span>
          <span className="text-white font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  unit: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 group"
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${color}15` }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div className="text-2xl font-bold text-white tabular-nums">
        <AnimatedCounter value={value} suffix={unit} />
      </div>
      <p className="text-xs text-white/30 mt-1">{label}</p>
    </motion.div>
  );
}

function ActivityCard({ activity }: { activity: (typeof recentActivities)[0] }) {
  const Icon = activityIcons[activity.type] || Activity;
  const color = activityColors[activity.type] || "#ffffff";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-4 py-4 border-b border-white/[0.04] group hover:bg-white/[0.02] px-2 rounded-lg transition-all duration-200"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}15` }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{activity.name}</p>
        <p className="text-xs text-white/30">{activity.date}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold text-white">
          {formatDistance(activity.distance, activity.type)}
        </p>
        <p className="text-xs text-white/30">{formatDuration(activity.duration)}</p>
      </div>
      {activity.heartRate && (
        <div className="text-right flex-shrink-0 hidden sm:block">
          <p className="text-xs text-[#FF4500]">{activity.heartRate} bpm</p>
        </div>
      )}
    </motion.div>
  );
}

// Training calendar heatmap
function TrainingCalendar() {
  const july2025 = monthlyCalendar[2025].July;
  const days = Array.from({ length: 31 }, (_, i) => {
    const activity = july2025.find((d) => d.day === i + 1);
    return activity || { day: i + 1, type: "None", load: 0 };
  });

  const colorMap: Record<string, string> = {
    Run: "#FF4500",
    Ride: "#0066FF",
    Swim: "#00BFFF",
    Rest: "rgba(255,255,255,0.05)",
    None: "rgba(255,255,255,0.03)",
  };

  return (
    <div>
      <p className="text-xs text-white/30 uppercase tracking-widest mb-4">July 2025</p>
      <div className="grid grid-cols-7 gap-1.5">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <div key={i} className="text-center text-[10px] text-white/20">{d}</div>
        ))}
        {/* Empty cells for first day offset (July 2025 starts on Tuesday) */}
        <div />
        {days.map((day) => (
          <motion.div
            key={day.day}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: day.day * 0.01 }}
            title={`${day.type} — Day ${day.day}`}
            className="aspect-square rounded flex items-center justify-center text-[9px] font-medium cursor-default hover:scale-110 transition-transform"
            style={{
              background: colorMap[day.type] || colorMap.None,
              color: day.load > 0 ? "rgba(255,255,255,0.6)" : "transparent",
              boxShadow: day.load >= 4
                ? `0 0 8px ${colorMap[day.type]}50`
                : "none",
            }}
          >
            {day.day}
          </motion.div>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-4">
        {Object.entries({ Run: "#FF4500", Ride: "#0066FF", Swim: "#00BFFF" }).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-sm" style={{ background: v }} />
            <span className="text-[10px] text-white/30">{k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrainingSection() {
  const [activeChart, setActiveChart] = useState<"distance" | "hours">("distance");

  return (
    <section id="training" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,102,255,0.05),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel number="02" label="Training Data" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tight text-white leading-[0.95] mb-6">
            The Numbers<br />
            <span className="text-white/20">Don&apos;t Lie.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl">
            Every kilometer logged. Every session tracked. Every watt measured.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <StatCard icon={Clock} label="Weekly Hours" value={trainingStats.weekly.totalHours} unit="h" color="#0066FF" />
          <StatCard icon={Flame} label="Day Streak" value={trainingStats.weekly.streak} unit="" color="#FF4500" />
          <StatCard icon={TrendingUp} label="Fitness Score" value={trainingStats.fitnessScore} unit="" color="#00BFFF" />
          <StatCard icon={Mountain} label="Monthly Elevation" value={trainingStats.monthly.elevation} unit="m" color="#9333EA" />
        </div>

        {/* Charts + Activity Feed */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Chart */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-semibold text-white">Weekly Training Load</h3>
              <div className="flex gap-2">
                {(["distance", "hours"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveChart(tab)}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-full transition-all duration-200 capitalize",
                      activeChart === tab
                        ? "bg-[#0066FF] text-white"
                        : "bg-white/5 text-white/40 hover:text-white"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              {activeChart === "distance" ? (
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="runGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF4500" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#FF4500" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="bikeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0066FF" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#0066FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="week" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="run" stroke="#FF4500" fill="url(#runGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="bike" stroke="#0066FF" fill="url(#bikeGrad)" strokeWidth={2} />
                </AreaChart>
              ) : (
                <BarChart data={weeklyData}>
                  <XAxis dataKey="week" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="hours" fill="#0066FF" fillOpacity={0.7} radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Activity feed */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <h3 className="text-base font-semibold text-white mb-4">Recent Sessions</h3>
            <div className="space-y-0">
              {recentActivities.slice(0, 5).map((act) => (
                <ActivityCard key={act.id} activity={act} />
              ))}
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <TrainingCalendar />
          </div>

          {/* Monthly totals */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <p className="text-xs text-white/30 uppercase tracking-widest mb-6">July 2025 Totals</p>
            {[
              { label: "Running", value: trainingStats.monthly.runDistance, max: 200, unit: "km", color: "#FF4500" },
              { label: "Cycling", value: trainingStats.monthly.rideDistance, max: 600, unit: "km", color: "#0066FF" },
              { label: "Swimming", value: trainingStats.monthly.swimDistance, max: 25, unit: "km", color: "#00BFFF" },
            ].map(({ label, value, max, unit, color }) => (
              <div key={label} className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">{label}</span>
                  <span className="text-sm font-semibold text-white">{value}{unit}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(value / max) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{ background: color, boxShadow: `0 0 8px ${color}60` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[10px] text-white/20">0</span>
                  <span className="text-[10px] text-white/20">Goal: {max}{unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
