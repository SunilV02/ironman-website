"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Flame, Bike, Waves, Activity } from "lucide-react";
import { useCountdown } from "@/hooks/use-countdown";
import { trainingStats } from "@/data/strava";
import { cn } from "@/lib/utils";

// Particle system
function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.7 ? "#0066FF" : "#ffffff",
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

// Countdown unit
function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <span className="text-5xl md:text-7xl font-bold tabular-nums text-white leading-none">
          {String(value).padStart(2, "0")}
        </span>
        <div className="absolute -bottom-1 left-0 right-0 h-px bg-[#0066FF]/40" />
      </div>
      <span className="text-[10px] text-white/30 tracking-[0.25em] uppercase mt-3">{label}</span>
    </div>
  );
}

export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  const countdown = useCountdown("2028-07-31T07:00:00");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    document.querySelector("#timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#080808]">
      {/* Animated background */}
      <div className="absolute inset-0">
        <Particles />
        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(0,102,255,0.12),transparent)]" />
        {/* Grid */}
        <div className="absolute inset-0 grid-overlay opacity-40" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#080808_100%)]" />
      </div>

      {/* Morphing glow orb */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#0066FF] opacity-[0.04] blur-[120px] pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.04, 0.07, 0.04],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Live clock */}
      <div className="absolute top-20 right-6 md:right-12 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-xs font-mono text-white/25 tracking-widest"
        >
          {currentTime}
        </motion.div>
      </div>

      {/* Main content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pt-16"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#0066FF]/30 bg-[#0066FF]/5 mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF] animate-pulse" />
          <span className="text-xs text-[#0066FF] tracking-widest uppercase font-medium">
            Active Training — Week {trainingStats.weekly.streak} Day Streak
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="text-[clamp(3.5rem,12vw,9rem)] font-black leading-[0.88] tracking-[-0.04em] text-white"
          >
            BECOME
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
            className="text-[clamp(3.5rem,12vw,9rem)] font-black leading-[0.88] tracking-[-0.04em] text-[#0066FF] text-glow-blue"
          >
            IRONMAN
          </motion.h1>
        </div>

        {/* Sub line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-white/40 text-base md:text-lg max-w-lg mx-auto leading-relaxed mb-16 font-light"
        >
          One man. Three disciplines. One finish line.
          <br />
          <span className="text-white/60">IRONMAN 70.3 — July 31, 2028.</span>
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mb-16"
        >
          <p className="text-[10px] tracking-[0.4em] text-white/30 uppercase mb-8 text-center">
            Countdown to IRONMAN 70.3
          </p>
          <div className="flex items-start gap-6 md:gap-10">
            <CountdownUnit value={countdown.days} label="Days" />
            <span className="text-white/20 text-4xl md:text-6xl font-thin mt-2">:</span>
            <CountdownUnit value={countdown.hours} label="Hours" />
            <span className="text-white/20 text-4xl md:text-6xl font-thin mt-2">:</span>
            <CountdownUnit value={countdown.minutes} label="Min" />
            <span className="text-white/20 text-4xl md:text-6xl font-thin mt-2">:</span>
            <CountdownUnit value={countdown.seconds} label="Sec" />
          </div>
        </motion.div>

        {/* Training status row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-6 mb-14"
        >
          {[
            { icon: Activity, label: "This Week", value: `${trainingStats.weekly.totalHours}h` },
            { icon: Waves, label: "Swim", value: "1500m" },
            { icon: Bike, label: "Ride", value: "68km" },
            { icon: Flame, label: "Streak", value: `${trainingStats.weekly.streak} days` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <Icon className="w-3.5 h-3.5 text-[#0066FF]" />
              <span className="text-xs text-white/40">{label}</span>
              <span className="text-xs font-semibold text-white">{value}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={scrollToNext}
            className="group px-8 py-4 bg-[#0066FF] text-white font-semibold text-sm tracking-wide rounded-full hover:bg-[#0052CC] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] flex items-center gap-3"
          >
            Follow The Journey
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </button>
          <button
            onClick={() => document.querySelector("#training")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 border border-white/15 text-white/60 hover:text-white hover:border-white/40 font-medium text-sm tracking-wide rounded-full transition-all duration-300"
          >
            View Training
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white/20 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-white/20" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
    </section>
  );
}
