import { HeroSection } from "@/components/sections/hero";
import { TimelineSection } from "@/components/sections/timeline";
import { TrainingSection } from "@/components/sections/training";
import { JournalSection } from "@/components/sections/journal";
import { GermanySection } from "@/components/sections/germany";
import { PhilosophySection } from "@/components/sections/philosophy";
import { GallerySection } from "@/components/sections/gallery";
import { ContactSection } from "@/components/sections/contact";
import { VideoIntro } from "@/components/sections/video-intro";
import { CinematicIntro } from "@/components/sections/cinematic-intro";

export default function Home() {
  return (
    <main className="relative bg-[#080808]">
      {/* Noise overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[9998] opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Cinematic IRONMAN intro — plays once on load, skip button after 1.5s */}
      <CinematicIntro />

      <HeroSection />

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <TimelineSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <TrainingSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <JournalSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <GermanySection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <PhilosophySection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <GallerySection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#0066FF]/20 to-transparent" />

      <ContactSection />
    </main>
  );
}
