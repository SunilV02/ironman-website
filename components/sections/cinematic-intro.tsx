"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinematicIntroProps {
  onComplete?: () => void;
}

// ─── Canvas scene renderer ────────────────────────────────────────────────────
function useCinematicCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>, phase: number) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Particle pool
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      life: number; maxLife: number; size: number; hue: number;
    }> = [];
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.3 - 0.1,
        life: Math.random() * 300,
        maxLife: 200 + Math.random() * 200,
        size: Math.random() * 2 + 0.3,
        hue: Math.random() > 0.7 ? 217 : 0,
      });
    }

    const draw = () => {
      t++;
      const w = canvas.width;
      const h = canvas.height;

      // Trail effect
      ctx.fillStyle = "rgba(8,8,8,0.18)";
      ctx.fillRect(0, 0, w, h);

      // ── Phase 0: Swim waves ──────────────────────────────────────────────
      if (phase === 0) {
        // Ocean surface
        for (let layer = 3; layer >= 0; layer--) {
          const baseY = h * 0.52 + layer * 28;
          const amp = 18 + layer * 6;
          const freq = 0.008 - layer * 0.001;
          const spd = 0.025 + layer * 0.01;
          const alpha = 0.12 + layer * 0.07;

          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 4) {
            const y = baseY
              + Math.sin(x * freq + t * spd) * amp
              + Math.sin(x * freq * 1.7 + t * spd * 0.8) * (amp * 0.4);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          const grad = ctx.createLinearGradient(0, baseY - amp, 0, h);
          grad.addColorStop(0, `rgba(0,80,200,${alpha + 0.05})`);
          grad.addColorStop(1, `rgba(0,30,80,${alpha})`);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Swimmer ripple rings
        const cx = w * 0.5 + Math.sin(t * 0.01) * w * 0.05;
        const cy = h * 0.48;
        for (let r = 0; r < 4; r++) {
          const radius = ((t * 1.2 + r * 40) % 120);
          const alpha = Math.max(0, 0.4 - radius / 120);
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(100,180,255,${alpha})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Light caustics on water
        for (let i = 0; i < 8; i++) {
          const lx = (w * 0.1 + i * w * 0.1 + Math.sin(t * 0.02 + i) * 30);
          const ly = h * 0.4 + Math.sin(t * 0.03 + i * 0.7) * 20;
          const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 60);
          lg.addColorStop(0, "rgba(120,200,255,0.06)");
          lg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = lg;
          ctx.fillRect(lx - 60, ly - 60, 120, 120);
        }

        // Horizon glow
        const hg = ctx.createLinearGradient(0, 0, 0, h * 0.55);
        hg.addColorStop(0, "rgba(0,0,10,1)");
        hg.addColorStop(0.5, "rgba(0,20,60,0.3)");
        hg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = hg;
        ctx.fillRect(0, 0, w, h * 0.55);
      }

      // ── Phase 1: Speed lines (bike) ──────────────────────────────────────
      if (phase === 1) {
        const vp = { x: w * 0.5, y: h * 0.48 };
        const numLines = 80;
        for (let i = 0; i < numLines; i++) {
          const angle = (i / numLines) * Math.PI * 2;
          const speed = 4 + (i % 5) * 2;
          const start = ((t * speed * 0.8 + i * 30) % 600) + 60;
          const len = 40 + (i % 3) * 60;
          const x1 = vp.x + Math.cos(angle) * start;
          const y1 = vp.y + Math.sin(angle) * start * 0.5;
          const x2 = vp.x + Math.cos(angle) * (start + len);
          const y2 = vp.y + Math.sin(angle) * (start + len) * 0.5;
          const alpha = Math.min(0.5, len / 200) * (0.3 + (i % 4) * 0.1);
          const isBlue = i % 5 === 0;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = isBlue ? `rgba(0,102,255,${alpha})` : `rgba(255,255,255,${alpha * 0.4})`;
          ctx.lineWidth = isBlue ? 1.5 : 0.8;
          ctx.stroke();
        }

        // Road surface
        const roadY = h * 0.62;
        const roadGrad = ctx.createLinearGradient(0, roadY, 0, h);
        roadGrad.addColorStop(0, "rgba(20,20,25,0.9)");
        roadGrad.addColorStop(1, "rgba(8,8,8,1)");
        ctx.fillStyle = roadGrad;
        ctx.fillRect(0, roadY, w, h - roadY);

        // Road markings
        for (let d = 0; d < 8; d++) {
          const progress = ((t * 8 + d * 80) % 600) / 600;
          const rx = w * 0.5 + (progress - 0.5) * w * 1.8;
          const ry = roadY + progress * (h - roadY) * 0.8;
          const rw = 6 + progress * 30;
          const rh = 3 + progress * 12;
          ctx.fillStyle = `rgba(255,255,255,${0.15 * progress})`;
          ctx.fillRect(rx - rw / 2, ry, rw, rh);
        }

        // Horizon light
        const hLight = ctx.createRadialGradient(w * 0.5, roadY, 0, w * 0.5, roadY, w * 0.6);
        hLight.addColorStop(0, "rgba(0,80,255,0.08)");
        hLight.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = hLight;
        ctx.fillRect(0, roadY - 100, w, 200);
      }

      // ── Phase 2: Run / finish (particles + track) ────────────────────────
      if (phase === 2) {
        // Track surface
        const trackY = h * 0.65;
        const trackGrad = ctx.createLinearGradient(0, trackY, 0, h);
        trackGrad.addColorStop(0, "rgba(180,60,0,0.3)");
        trackGrad.addColorStop(1, "rgba(100,30,0,0.1)");
        ctx.fillStyle = trackGrad;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, trackY + 60, w * 0.7, 80, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crowd energy particles
        particles.forEach((p) => {
          p.x += p.vx + Math.sin(t * 0.02 + p.y * 0.01) * 0.3;
          p.y += p.vy;
          p.life++;
          if (p.life > p.maxLife || p.y < 0) {
            p.x = Math.random() * canvas.width;
            p.y = canvas.height * 0.8;
            p.life = 0;
            p.vy = -(Math.random() * 1.5 + 0.5);
          }
          const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.hue === 217
            ? `rgba(0,102,255,${alpha})`
            : `rgba(255,255,255,${alpha * 0.5})`;
          ctx.fill();
        });

        // Finish line glow
        const flx = w * 0.5;
        const flGrad = ctx.createRadialGradient(flx, trackY, 0, flx, trackY, 200);
        flGrad.addColorStop(0, "rgba(0,102,255,0.15)");
        flGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = flGrad;
        ctx.fillRect(flx - 200, trackY - 200, 400, 400);

        // Pulsing ring
        const ringR = 80 + Math.sin(t * 0.05) * 20;
        ctx.beginPath();
        ctx.arc(flx, trackY, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,102,255,${0.3 + Math.sin(t * 0.05) * 0.2})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // ── Shared: floating light particles ────────────────────────────────
      if (phase !== 2) {
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life++;
          if (p.life > p.maxLife || p.y < 0 || p.y > canvas.height) {
            p.x = Math.random() * canvas.width;
            p.y = canvas.height;
            p.life = 0;
          }
          const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.35;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.hue === 217
            ? `rgba(0,102,255,${alpha})`
            : `rgba(255,255,255,${alpha * 0.6})`;
          ctx.fill();
        });
      }

      // ── Vignette ─────────────────────────────────────────────────────────
      const vig = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.9);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.75)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef, phase]);
}

// ─── Cinematic text sequences per phase ──────────────────────────────────────
const PHASES = [
  {
    label: "SWIM",
    stat: "1.9 KM",
    sub: "Open water. Every breath counts.",
    color: "#00BFFF",
  },
  {
    label: "BIKE",
    stat: "90 KM",
    sub: "90 kilometers of pure commitment.",
    color: "#0066FF",
  },
  {
    label: "RUN",
    stat: "21.1 KM",
    sub: "When the legs quit, the mind takes over.",
    color: "#FF4500",
  },
];

const PHASE_DURATION = 3200; // ms per phase
const TOTAL_DURATION = PHASE_DURATION * PHASES.length + 1800;

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const [exiting, setExiting] = useState(false);

  useCinematicCanvas(canvasRef, phase);

  useEffect(() => {
    // Phase transitions
    const timers: ReturnType<typeof setTimeout>[] = [];
    PHASES.forEach((_, i) => {
      if (i > 0) {
        timers.push(setTimeout(() => setPhase(i), i * PHASE_DURATION));
      }
    });
    timers.push(setTimeout(() => setShowFinal(true), PHASES.length * PHASE_DURATION));
    timers.push(setTimeout(dismiss, TOTAL_DURATION));
    return () => timers.forEach(clearTimeout);
  }, []);

  const dismiss = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 900);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9990] bg-[#080808] overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Canvas background */}
          <motion.canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            animate={exiting ? { scale: 1.06, opacity: 0.3 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Film grain overlay */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

          {/* Letterbox bars */}
          <div className="absolute top-0 left-0 right-0 h-[8vh] bg-black" />
          <div className="absolute bottom-0 left-0 right-0 h-[8vh] bg-black" />

          {/* Phase label — top left */}
          <AnimatePresence mode="wait">
            <motion.div
              key={phase}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="absolute top-[12vh] left-8 md:left-16"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-px" style={{ background: PHASES[phase].color }} />
                <span className="text-[11px] tracking-[0.35em] uppercase font-medium"
                  style={{ color: PHASES[phase].color }}>
                  {PHASES[phase].label}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Phase stat — top right */}
          <AnimatePresence mode="wait">
            <motion.div
              key={phase + "stat"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="absolute top-[11vh] right-8 md:right-16"
            >
              <span className="text-xl font-bold font-mono text-white/60">{PHASES[phase].stat}</span>
            </motion.div>
          </AnimatePresence>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-8 text-center">
            <AnimatePresence mode="wait">
              {!showFinal ? (
                <motion.div
                  key={phase + "center"}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-white/30 text-sm md:text-base tracking-[0.25em] uppercase mb-4">
                    {PHASES[phase].sub}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="final"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-4"
                >
                  <motion.p
                    initial={{ opacity: 0, letterSpacing: "0.5em" }}
                    animate={{ opacity: 1, letterSpacing: "0.3em" }}
                    transition={{ duration: 1 }}
                    className="text-white/40 text-xs md:text-sm uppercase tracking-[0.3em]"
                  >
                    The Journey of
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[clamp(3.5rem,12vw,9rem)] font-black text-white tracking-[-0.04em] leading-none"
                  >
                    SUNIL
                  </motion.h1>
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="w-24 h-px bg-[#0066FF]"
                    style={{ boxShadow: "0 0 20px #0066FF" }}
                  />
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-base md:text-xl font-semibold tracking-[0.2em] uppercase"
                    style={{ color: "#0066FF", textShadow: "0 0 30px rgba(0,102,255,0.8)" }}
                  >
                    Becoming IRONMAN
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0, duration: 0.6 }}
                    className="text-white/25 text-xs tracking-widest uppercase mt-2"
                  >
                    Goa 70.3 · January 18, 2026
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Phase progress dots — bottom center */}
          <div className="absolute bottom-[12vh] left-1/2 -translate-x-1/2 flex gap-2">
            {PHASES.map((p, i) => (
              <motion.div
                key={i}
                className="h-[2px] rounded-full transition-all duration-500"
                style={{
                  background: i <= phase ? PHASES[i].color : "rgba(255,255,255,0.15)",
                  width: i === phase ? 24 : 8,
                }}
              />
            ))}
          </div>

          {/* Skip — top right */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            onClick={dismiss}
            className="absolute top-[12vh] right-8 md:right-16 pointer-events-auto text-white/30 hover:text-white/70 text-xs tracking-widest uppercase transition-colors duration-300"
            style={{ marginTop: "2rem" }}
          >
            Skip →
          </motion.button>

          {/* Overall progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
            <motion.div
              className="h-full bg-[#0066FF]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: TOTAL_DURATION / 1000, ease: "linear" }}
              style={{ boxShadow: "0 0 8px #0066FF" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
