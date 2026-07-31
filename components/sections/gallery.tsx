"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, Upload } from "lucide-react";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// ADD YOUR PHOTOS HERE
//
// Drop your workout images into:  public/gallery/
// Then add entries below like:
//   { id: 7, src: "/gallery/morning-run.jpg", title: "5am Run", ... }
//
// Supported: .jpg .jpeg .png .webp .avif
// Leave `src` as empty string ("") to show the animated placeholder.
// ─────────────────────────────────────────────────────────────────────────────
const galleryItems = [
  {
    id: 1,
    src: "",               // ← replace with "/gallery/your-photo.jpg"
    title: "Early Morning 12K",
    category: "Running",
    date: "Jul 2025",
    color: "#FF4500",
    aspect: "aspect-[4/3]",
    description: "5:30am. The city is asleep. These are the sessions that matter most.",
  },
  {
    id: 2,
    src: "",
    title: "Pool Session #47",
    category: "Swimming",
    date: "Jul 2025",
    color: "#00BFFF",
    aspect: "aspect-square",
    description: "1500m. Every stroke a little cleaner than yesterday.",
  },
  {
    id: 3,
    src: "",
    title: "Sunday Ride",
    category: "Cycling",
    date: "Jul 2025",
    color: "#0066FF",
    aspect: "aspect-[3/4]",
    description: "68km. Legs burning at the top of the climb. Wouldn't have it any other way.",
  },
  {
    id: 4,
    src: "",
    title: "First 5K Finish Line",
    category: "Running",
    date: "Jun 2024",
    color: "#FF4500",
    aspect: "aspect-[16/9]",
    description: "32:14. The moment everything changed.",
  },
  {
    id: 5,
    src: "",
    title: "Brick Session",
    category: "Triathlon",
    date: "Nov 2024",
    color: "#9333EA",
    aspect: "aspect-square",
    description: "Swim → Bike. The transition is trained, not natural.",
  },
  {
    id: 6,
    src: "",
    title: "10K Finish",
    category: "Running",
    date: "Sep 2024",
    color: "#FF4500",
    aspect: "aspect-[4/3]",
    description: "1:02:41. The day I became a runner.",
  },
];

type GalleryItem = typeof galleryItems[0];

// Gradient placeholder for items without a real photo
function GalleryPlaceholder({ color, title, category, className }: {
  color: string; title: string; category: string; className?: string;
}) {
  return (
    <div
      className={cn("w-full h-full rounded-xl overflow-hidden relative", className)}
      style={{
        background: `linear-gradient(135deg, ${color}08 0%, ${color}18 50%, ${color}05 100%)`,
        border: `1px solid ${color}20`,
      }}
    >
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
      }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-30">
        <Upload className="w-6 h-6" style={{ color }} />
        <span className="text-[10px] uppercase tracking-widest" style={{ color }}>Add photo</span>
      </div>
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <span className="text-[10px] uppercase tracking-widest mb-1" style={{ color }}>{category}</span>
        <p className="text-sm font-semibold text-white/80 leading-tight">{title}</p>
      </div>
      <div className="absolute top-4 right-4 w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
    </div>
  );
}

// Real photo tile
function GalleryPhoto({ item, className }: { item: GalleryItem; className?: string }) {
  if (!item.src) {
    return <GalleryPlaceholder color={item.color} title={item.title} category={item.category} className={className} />;
  }
  return (
    <div className={cn("relative w-full h-full rounded-xl overflow-hidden", className)}>
      <Image
        src={item.src}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <span className="text-[10px] uppercase tracking-widest mb-1" style={{ color: item.color }}>{item.category}</span>
        <p className="text-sm font-semibold text-white leading-tight">{item.title}</p>
      </div>
    </div>
  );
}

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedItem = selectedIndex !== null ? galleryItems[selectedIndex] : null;

  const prev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length);
  }, [selectedIndex]);

  const next = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryItems.length);
  }, [selectedIndex]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape") setSelectedIndex(null);
  }, [prev, next]);

  return (
    <section id="gallery" className="relative py-32 overflow-hidden" onKeyDown={handleKeyDown}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,69,0,0.04),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel number="06" label="The Gallery" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tight text-white leading-[0.95] mb-4">
            The Moments<br />
            <span className="text-white/20">That Built This.</span>
          </h2>
        </motion.div>

        {/* Upload hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/25 text-sm mb-12 flex items-center gap-2"
        >
          <Upload className="w-3.5 h-3.5" />
          Drop your workout photos in <code className="text-[#0066FF]/70 text-xs bg-[#0066FF]/5 px-1.5 py-0.5 rounded">public/gallery/</code> and update the paths in <code className="text-white/40 text-xs bg-white/5 px-1.5 py-0.5 rounded">components/sections/gallery.tsx</code>
        </motion.p>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={cn("cursor-pointer group relative", item.aspect)}
              onClick={() => setSelectedIndex(i)}
            >
              <GalleryPhoto item={item} className="w-full h-full" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-xl flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 w-6 h-6 drop-shadow-lg" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen viewer */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-2xl w-full mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <GalleryPhoto item={selectedItem} className="w-full h-full" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{selectedItem.title}</p>
                  <p className="text-white/40 text-sm mt-1">{selectedItem.description}</p>
                </div>
                <span className="text-xs text-white/25 font-mono">{selectedItem.date}</span>
              </div>

              <button onClick={() => setSelectedIndex(null)} className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <X className="w-4 h-4 text-white" />
              </button>
              <button onClick={prev} className="absolute left-0 top-1/3 -translate-x-14 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors hidden md:flex">
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button onClick={next} className="absolute right-0 top-1/3 translate-x-14 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors hidden md:flex">
                <ChevronRight className="w-4 h-4 text-white" />
              </button>

              <div className="flex justify-center gap-2 mt-6">
                {galleryItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedIndex(i)}
                    className={cn("h-1.5 rounded-full transition-all duration-200", i === selectedIndex ? "bg-[#0066FF] w-4" : "bg-white/20 w-1.5")}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
