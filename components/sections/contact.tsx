"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.06),transparent_70%)]" />

      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <SectionLabel number="07" label="Stay Connected" className="justify-center" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-black tracking-tight text-white leading-[0.9] mb-6">
            Follow<br />
            <span className="text-[#0066FF]">The Journey.</span>
          </h2>
          <p className="text-white/40 text-lg leading-relaxed max-w-md mx-auto">
            Race updates. Training reports. The honest stories from the road.
            No noise. Just the journey.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16"
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div
                className={cn(
                  "flex-1 relative rounded-full border transition-all duration-300 overflow-hidden",
                  focused ? "border-[#0066FF]/60 shadow-[0_0_20px_rgba(0,102,255,0.2)]" : "border-white/15"
                )}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent px-6 py-4 text-sm text-white placeholder:text-white/25 outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="group px-6 py-4 bg-[#0066FF] text-white font-semibold text-sm rounded-full hover:bg-[#0052CC] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] flex items-center justify-center gap-2 flex-shrink-0"
              >
                Subscribe
                <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-[#0066FF]"
            >
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">You&apos;re in. See you at the finish line.</span>
            </motion.div>
          )}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            { label: "Strava", href: "#" },
            { label: "Instagram", href: "#" },
            { label: "LinkedIn", href: "#" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="group flex items-center gap-1.5 text-xs text-white/30 hover:text-white transition-colors duration-300"
            >
              {social.label}
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-24 pt-8 border-t border-white/[0.04]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <path d="M16 2L30 9V23L16 30L2 23V9L16 2Z" stroke="#0066FF" strokeWidth="1.5" fill="none" />
                <text x="50%" y="56%" textAnchor="middle" dominantBaseline="middle" fill="#0066FF" fontSize="7" fontWeight="800" fontFamily="system-ui">IM</text>
              </svg>
            </div>
            <span className="text-xs text-white/25">Sunil — IRONMAN Journey</span>
          </div>
          <p className="text-xs text-white/15 font-mono">
            {new Date().getFullYear()} · Goa 70.3 · January 18, 2026
          </p>
        </div>
      </div>
    </section>
  );
}
