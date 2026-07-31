"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Tag, ChevronDown, BookOpen, Lightbulb } from "lucide-react";
import { journalEntries } from "@/data/journal";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";
import type { JournalEntry } from "@/types";

const categoryColors: Record<string, string> = {
  training: "#0066FF",
  race: "#FF4500",
  life: "#9333EA",
  reflection: "#10B981",
};

const categoryLabels: Record<string, string> = {
  training: "Training",
  race: "Race",
  life: "Life",
  reflection: "Reflection",
};

function JournalCard({ entry, index }: { entry: JournalEntry; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const color = categoryColors[entry.category] || "#0066FF";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="group"
    >
      <div
        className={cn(
          "relative rounded-2xl border transition-all duration-500 overflow-hidden",
          expanded ? "border-white/15 bg-white/[0.03]" : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.1] hover:bg-white/[0.02]"
        )}
      >
        {/* Left accent bar */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[3px]"
          style={{ background: color, opacity: expanded ? 1 : 0.4 }}
        />

        {/* Card header */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-left px-7 py-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              {/* Meta row */}
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-medium"
                  style={{ background: `${color}15`, color }}
                >
                  {categoryLabels[entry.category]}
                </span>
                <div className="flex items-center gap-1.5 text-white/25">
                  <Calendar className="w-3 h-3" />
                  <span className="text-xs font-mono">{entry.date}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-tight">
                {entry.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm text-white/40 leading-relaxed line-clamp-2">
                {entry.excerpt}
              </p>
            </div>

            {/* Expand button */}
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mt-1"
            >
              <ChevronDown className="w-4 h-4 text-white/40" />
            </motion.div>
          </div>

          {/* Stats preview when collapsed */}
          {!expanded && entry.stats && (
            <div className="flex gap-4 mt-4">
              {entry.stats.slice(0, 3).map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-sm font-bold text-white">{s.value}</p>
                  <p className="text-[10px] text-white/25">{s.label}</p>
                </div>
              ))}
            </div>
          )}
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="px-7 pb-7">
                {/* Divider */}
                <div className="h-px bg-white/5 mb-6" />

                {/* Full content */}
                <div className="prose prose-invert max-w-none mb-6">
                  {entry.content.split("\n\n").map((para, i) => (
                    <p key={i} className="text-white/60 text-sm leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Stats grid */}
                {entry.stats && entry.stats.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    {entry.stats.map((s) => (
                      <div key={s.label} className="text-center">
                        <p className="text-lg font-bold text-white">{s.value}</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider">{s.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Lesson learned */}
                {entry.lesson && (
                  <div className="flex gap-3 p-4 rounded-xl" style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
                    <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color }}>Lesson Learned</p>
                      <p className="text-sm text-white/70 italic">&ldquo;{entry.lesson}&rdquo;</p>
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1.5 text-[10px] text-white/25 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function JournalSection() {
  const [filter, setFilter] = useState<string>("all");
  const categories = ["all", "training", "race", "life", "reflection"];

  const filtered = filter === "all"
    ? journalEntries
    : journalEntries.filter((e) => e.category === filter);

  return (
    <section id="journal" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(147,51,234,0.04),transparent_60%)]" />

      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <SectionLabel number="03" label="The Journal" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tight text-white leading-[0.95] mb-6">
            The Story<br />
            <span className="text-white/20">In Real Time.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl leading-relaxed">
            Not a highlight reel. Every struggle. Every lesson. Every breakthrough.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "text-xs px-4 py-2 rounded-full capitalize transition-all duration-200",
                filter === cat
                  ? "bg-[#0066FF] text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]"
                  : "bg-white/[0.04] text-white/40 border border-white/[0.06] hover:text-white hover:border-white/20"
              )}
            >
              {cat === "all" ? "All Entries" : cat}
            </button>
          ))}
        </div>

        {/* Entry count */}
        <div className="flex items-center gap-2 mb-8">
          <BookOpen className="w-3.5 h-3.5 text-white/25" />
          <span className="text-xs text-white/25">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
          </span>
        </div>

        {/* Journal entries */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((entry, i) => (
              <JournalCard key={entry.id} entry={entry} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
