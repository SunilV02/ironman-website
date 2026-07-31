"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoIntroProps {
  videoSrc?: string;
  onComplete?: () => void;
}

export function VideoIntro({ videoSrc, onComplete }: VideoIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(!!videoSrc);
  const [showSkip, setShowSkip] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!videoSrc) return;
    const skipTimer = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(skipTimer);
  }, [videoSrc]);

  const dismiss = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 800);
  };

  if (!videoSrc) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9990] bg-black overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Video */}
          <motion.div
            animate={exiting ? { scale: 1.08 } : { scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              onEnded={dismiss}
              onError={dismiss}
            />
          </motion.div>

          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

          {/* Center title */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="text-white/50 text-xs uppercase tracking-[0.4em] mb-6"
            >
              The Journey of
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(3rem,10vw,8rem)] font-black text-white tracking-[-0.04em] leading-none mb-4"
            >
              SUNIL
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="text-[#0066FF] text-base md:text-xl font-semibold tracking-[0.2em] uppercase"
              style={{ textShadow: "0 0 30px rgba(0,102,255,0.8)" }}
            >
              Becoming IRONMAN
            </motion.p>
          </div>

          {/* Skip button */}
          <AnimatePresence>
            {showSkip && (
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={dismiss}
                className="absolute top-6 right-6 flex items-center gap-2 text-white/50 hover:text-white text-sm px-4 py-2 rounded-full border border-white/20 hover:border-white/50 transition-all duration-300 backdrop-blur-sm bg-black/20"
              >
                Skip
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M2 2L10 6L2 10V2Z" />
                  <rect x="9" y="2" width="1.5" height="8" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Bottom progress bar (video duration) */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
            <motion.div
              className="h-full bg-[#0066FF]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 30, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
