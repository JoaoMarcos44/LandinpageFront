import { motion } from "motion/react";
import { Project } from "../../types";
import { X, ExternalLink, ArrowRight, Sparkles, Filter, Code } from "lucide-react";
import { useState } from "react";

interface ProjectOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const DELIVERED_PROJECTS: Project[] = [
  {
    id: "proj_1",
    title: "Aether VR Universe",
    category: "Jogos",
    year: "2026",
    description: "Um universo virtual interativo com gráficos hiper-realistas e exploração espacial imersiva.",
    tags: ["Unreal Engine", "VR", "Metaverse", "Multiplayer"],
    metrics: "120fps cravados"
  },
  {
    id: "proj_2",
    title: "Meta Horizon Workspace",
    category: "Produtividade",
    year: "2025",
    description: "Um ambiente colaborativo virtual perfeito para reuniões e modular design com baixa latência.",
    tags: ["Work", "WebRTC", "Collaboration", "Avatars"],
    metrics: "Áudio Espacial 3D"
  },
  {
    id: "proj_3",
    title: "Nova Cinema Experience",
    category: "Cinema VR",
    year: "2025",
    description: "Aplicativo de cinema imersivo com telas de resolução 8K virtuais e ambientes personalizáveis.",
    tags: ["Media", "Streaming", "8K Resolution", "Theater"],
    metrics: "Telas de até 300\""
  },
  {
    id: "proj_4",
    title: "Apex Flight Simulator",
    category: "Simuladores",
    year: "2026",
    description: "Simulador de voo profissional com física avançada e mapeamento de controle manual sem controles físicos.",
    tags: ["Simulation", "Physics", "Aviation", "Training"],
    metrics: "Hand Tracking 2.0"
  },
  {
    id: "proj_5",
    title: "VRChat & Social",
    category: "Social",
    year: "2024",
    description: "Plataforma social com avatares customizáveis e rastreamento ocular e facial em tempo real.",
    tags: ["Social", "Tracking", "Avatars", "Community"],
    metrics: "Face Tracking"
  }
];

export function ProjectOverlay({ isOpen, onClose }: ProjectOverlayProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  if (!isOpen) return null;

  const categories = ["All", ...Array.from(new Set(DELIVERED_PROJECTS.map(p => p.category)))];

  const filteredProjects = selectedCategory === "All"
    ? DELIVERED_PROJECTS
    : DELIVERED_PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div id="project-overlay-container" className="fixed inset-0 z-50 flex items-center justify-end font-sans">
      {/* Background Dim Backdrop */}
      <motion.div
        id="project-overlay-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
      />

      {/* Drawer Body */}
      <motion.div
        id="project-overlay-body"
        initial={{ x: "100%", opacity: 0.95 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0.95 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="relative w-full max-w-lg md:max-w-xl h-full bg-[#050505]/95 border-l border-neutral-800/80 p-6 md:p-8 flex flex-col overflow-y-auto no-scrollbar shadow-2xl"
      >
        {/* Header */}
        <div id="project-overlay-header" className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-coral font-mono text-xs uppercase tracking-widest text-glow mb-1">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Catálogo de Apps</span>
            </div>
            <h3 className="text-2xl font-light tracking-tight text-white font-display">
              150+ Experiências em VR
            </h3>
          </div>
          <button
            id="close-portfolio-btn"
            onClick={onClose}
            className="p-2 rounded-full border border-neutral-800 hover:border-coral/40 text-neutral-400 hover:text-white transition-all cursor-pointer bg-neutral-900/60"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Chips */}
        <div id="project-overlay-categories" className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-tight transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-coral text-white border-coral"
                  : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Content list */}
        <div id="project-overlay-content" className="space-y-6 flex-1">
          {filteredProjects.map((project, idx) => (
            <motion.div
              id={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              key={project.id}
              className="p-5 rounded-xl border border-neutral-800/80 bg-neutral-950/50 hover:bg-[#0d0d0d]/70 hover:border-coral/25 transition-all group"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <span className="font-mono text-[10px] text-neutral-500 tracking-wider block mb-1">
                    {project.category} &bull; {project.year}
                  </span>
                  <h4 className="text-lg font-medium text-white group-hover:text-coral transition-colors tracking-tight">
                    {project.title}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-coral/5 border border-coral/10 font-mono text-[10px] text-coral">
                  {project.metrics}
                </div>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                {project.tags.map(t => (
                  <span key={t} className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[9px] font-mono text-neutral-400">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer info banner */}
        <div id="project-overlay-footer" className="mt-8 pt-6 border-t border-neutral-900 text-center">
          <p className="text-[11px] font-mono text-neutral-500">
            Navegue pela maior biblioteca de aplicativos de realidade virtual.
          </p>
          <button
            onClick={onClose}
            className="mt-3 inline-flex items-center gap-1.5 text-xs text-coral hover:text-white transition-colors tracking-tight font-mono cursor-pointer"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
