"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 12 + 4;
      });
    }, 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-[#080808] flex flex-col items-center justify-center"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 4L44 14V34L24 44L4 34V14L24 4Z"
                stroke="#0066FF"
                strokeWidth="1.5"
                fill="none"
                className="animate-pulse"
              />
              <path
                d="M24 14L34 19V29L24 34L14 29V19L24 14Z"
                fill="#0066FF"
                fillOpacity="0.2"
              />
              <text x="50%" y="56%" textAnchor="middle" dominantBaseline="middle" fill="#0066FF" fontSize="12" fontWeight="700" fontFamily="system-ui">IM</text>
            </svg>
          </motion.div>

          {/* Progress bar */}
          <div className="w-48 h-px bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-[#0066FF]"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>

          <motion.p
            className="mt-6 text-white/30 text-xs tracking-[0.3em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Loading Journey
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
