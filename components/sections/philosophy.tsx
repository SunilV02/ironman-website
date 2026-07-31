"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { quotes, principles } from "@/data/philosophy";
import { SectionLabel } from "@/components/ui/section-label";

function QuoteBlock({ quote, index }: { quote: { id: number; text: string; author: string }; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.1, 1, 1, 0.1]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className="py-24 border-b border-white/[0.04] last:border-0"
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[clamp(1.5rem,4vw,2.8rem)] font-light text-white/80 leading-[1.2] tracking-tight italic mb-8"
        >
          &ldquo;{quote.text}&rdquo;
        </motion.blockquote>
        <motion.cite
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xs text-white/25 tracking-[0.3em] uppercase not-italic"
        >
          — {quote.author}
        </motion.cite>
      </div>
    </motion.div>
  );
}

export function PhilosophySection() {
  return (
    <section id="philosophy" className="relative overflow-hidden">
      {/* Gradient backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.04),transparent_70%)]" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 py-32">
        <SectionLabel number="05" label="The Mindset" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tight text-white leading-[0.95] mb-6">
            What Drives<br />
            <span className="text-white/20">The Machine.</span>
          </h2>
        </motion.div>

        {/* Principles grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-32">
          {principles.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-500"
            >
              <div className="w-8 h-px bg-[#0066FF] mb-5 group-hover:w-12 transition-all duration-300" />
              <h3 className="text-base font-bold text-white mb-3">{p.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Manifesto — large editorial text */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-6 text-center"
          >
            {[
              { text: "Discipline.", size: "text-[clamp(3rem,8vw,7rem)]", color: "text-white" },
              { text: "One more kilometer.", size: "text-[clamp(1.5rem,4vw,3.5rem)]", color: "text-white/60" },
              { text: "One more ride.", size: "text-[clamp(1.5rem,4vw,3.5rem)]", color: "text-white/40" },
              { text: "One more swim.", size: "text-[clamp(1.5rem,4vw,3.5rem)]", color: "text-white/25" },
              { text: "The finish line isn't today.", size: "text-[clamp(1rem,2.5vw,2rem)]", color: "text-white/20" },
              { text: "But it is coming.", size: "text-[clamp(1.5rem,4vw,3.5rem)]", color: "text-[#0066FF]" },
            ].map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
              >
                <p
                  className={`font-black leading-none tracking-tight ${line.size} ${line.color}`}
                  style={line.color === "text-[#0066FF]" ? { textShadow: "0 0 40px rgba(0,102,255,0.5)" } : {}}
                >
                  {line.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Quotes */}
        <div>
          <p className="text-xs text-white/20 tracking-[0.3em] uppercase text-center mb-16">Words That Keep Me Moving</p>
          <div>
            {quotes.map((quote, i) => (
              <QuoteBlock key={quote.id} quote={quote} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
