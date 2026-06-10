import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { BackgroundParticles } from "./components/ui/BackgroundParticles";
import { BackgroundVideo } from "./components/ui/BackgroundVideo";
import { ProjectOverlay } from "./components/ui/ProjectOverlay";
import { TestimonialOverlay } from "./components/ui/TestimonialOverlay";
import { GetStartedModal } from "./components/ui/GetStartedModal";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { TechSpecs } from "./components/sections/TechSpecs";
import { StatsAndPartners } from "./components/sections/StatsAndPartners";

export default function App() {
  // Overlays or Modals control states
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);

  return (
    <div id="landing-page-root" className="relative min-h-screen w-full bg-[#010408] text-white overflow-x-hidden flex flex-col justify-between selection:bg-coral selection:text-white p-6 md:p-12 lg:p-16">
      
      {/* Immersive loop background video & cyber overlays */}
      <BackgroundVideo />

      {/* Interactive back particle canvas */}
      <BackgroundParticles />

      {/* FIXED TOP NAVBAR */}
      <Navbar onOpenGetStarted={() => setIsGetStartedOpen(true)} />

      {/* 1. TOP NAV / HEADER METADATA AREA & BODY CONTENT */}
      <Hero onOpenGetStarted={() => setIsGetStartedOpen(true)} />

      {/* 2.5 TECH SPECS SECTION */}
      <TechSpecs />

      {/* 3. BOTTOM AREA - STATS & PARTNERS GRID */}
      <StatsAndPartners 
        onOpenProjects={() => setIsProjectsOpen(true)} 
        onOpenTestimonials={() => setIsTestimonialsOpen(true)} 
      />

      {/* 4. MODALS & OVERLAYS LIST */}
      <AnimatePresence>
        {isProjectsOpen && (
          <ProjectOverlay 
            isOpen={isProjectsOpen} 
            onClose={() => setIsProjectsOpen(false)} 
          />
        )}
        
        {isTestimonialsOpen && (
          <TestimonialOverlay 
            isOpen={isTestimonialsOpen} 
            onClose={() => setIsTestimonialsOpen(false)} 
          />
        )}

        {isGetStartedOpen && (
          <GetStartedModal 
            isOpen={isGetStartedOpen} 
            onClose={() => setIsGetStartedOpen(false)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}
