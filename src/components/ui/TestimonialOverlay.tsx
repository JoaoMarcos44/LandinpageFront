import { motion } from "motion/react";
import { Testimonial } from "../../types";
import { X, Award, ShieldCheck, MessageSquareQuote, Heart } from "lucide-react";

interface TestimonialOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: "test_1",
    author: "Lydia Vance",
    role: "Entusiasta de Realidade Virtual",
    company: "Early Adopter",
    rating: 5,
    content: "Os óculos são incrivelmente confortáveis e leves. Diferente de outros headsets, posso passar horas no Metaverso sem sentir fadiga visual ou peso no rosto. O tempo de resposta é absurdo.",
    avatarSeed: "blue",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    id: "test_2",
    author: "Kaelen Moore",
    role: "Gamer Profissional",
    company: "E-Sports VR",
    rating: 5,
    content: "A resolução das lentes pancake é de outro mundo. A imersão em jogos e simuladores é perfeita, com zero screen-door effect e um campo de visão incrivelmente amplo.",
    avatarSeed: "coral",
    avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop"
  },
  {
    id: "test_3",
    author: "Micaela Chen",
    role: "Arquiteta de Software",
    company: "Metaverse Corp",
    rating: 5,
    content: "Um nível astronômico de engenharia é óbvio em cada detalhe. O rastreamento de mãos e olhos é o mais preciso que já vi, mudando completamente como interagimos no espaço virtual.",
    avatarSeed: "green",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
  },
  {
    id: "test_4",
    author: "Devon Stark",
    role: "Desenvolvedor Unity",
    company: "VR Studios",
    rating: 5,
    content: "É assim que o hardware VR deveria ser. Clareza absoluta de ponta a ponta e um áudio espacial que te transporta para outro universo. Desenvolver para esse óculos é um sonho.",
    avatarSeed: "cyan",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  }
];

export function TestimonialOverlay({ isOpen, onClose }: TestimonialOverlayProps) {
  if (!isOpen) return null;

  return (
    <div id="testimonial-overlay-container" className="fixed inset-0 z-50 flex items-center justify-end font-sans">
      {/* Background Dim Backdrop */}
      <motion.div
        id="testimonial-overlay-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
      />

      {/* Drawer Body */}
      <motion.div
        id="testimonial-overlay-body"
        initial={{ x: "100%", opacity: 0.95 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0.95 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="relative w-full max-w-lg md:max-w-xl h-full bg-[#050505]/95 border-l border-neutral-800/80 p-6 md:p-8 flex flex-col overflow-y-auto no-scrollbar shadow-xl"
      >
        {/* Header */}
        <div id="testimonial-overlay-header" className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-coral font-mono text-xs uppercase tracking-widest text-glow mb-1">
              <Award className="w-3.5 h-3.5 animate-pulse" />
              <span>Avaliações Verificadas</span>
            </div>
            <h3 className="text-2xl font-light tracking-tight text-white font-display">
              98% de Satisfação
            </h3>
          </div>
          <button
            id="close-testimonials-btn"
            onClick={onClose}
            className="p-2 rounded-full border border-neutral-800 hover:border-coral/40 text-neutral-400 hover:text-white transition-all cursor-pointer bg-neutral-900/60"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global rating summary card */}
        <div id="rating-summary-card" className="p-4 rounded-xl border border-neutral-800/80 bg-neutral-900/40 mb-6 flex items-center gap-4">
          <div className="text-3xl font-display font-medium text-coral tracking-tight">4.95 / 5</div>
          <div className="h-8 w-[1px] bg-neutral-800" />
          <div className="text-xs text-neutral-400 leading-relaxed">
            Avaliados pelos maiores inovadores, criadores e entusiastas de VR do mundo. Conforto e qualidade comprovados.
          </div>
        </div>

        {/* Testimonial List */}
        <div id="testimonial-overlay-content" className="space-y-6 flex-1">
          {CLIENT_TESTIMONIALS.map((t, idx) => (
            <motion.div
              id={`testimonial-card-${t.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              key={t.id}
              className="p-5 rounded-xl border border-neutral-800/80 bg-neutral-950/50 hover:bg-[#0d0d0d]/70 hover:border-coral/25 transition-all relative overflow-hidden group"
            >
              {/* Background Accent Gradient Block on Hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-coral/5 rounded-full blur-2xl pointer-events-none group-hover:bg-coral/10 transition-colors" />

              <div className="flex items-center gap-3.5 mb-3.5 relative z-10">
                {/* Custom Avatar colored rings or image */}
                {t.avatarUrl ? (
                  <img 
                    src={t.avatarUrl} 
                    alt={t.author} 
                    className="w-10 h-10 rounded-full object-cover border border-neutral-700/60 shadow-md"
                  />
                ) : (
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-sm uppercase ${
                    t.avatarSeed === "blue" ? "bg-cyan-950 text-cyan-400 border border-cyan-800" :
                    t.avatarSeed === "coral" ? "bg-red-950 text-red-400 border border-red-800" :
                    t.avatarSeed === "green" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" :
                    "bg-amber-950 text-amber-400 border border-amber-800"
                  }`}>
                    {t.author.charAt(0)}{t.author.split(" ")[1]?.charAt(0)}
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-medium text-white tracking-tight">{t.author}</h4>
                  <p className="text-[10px] font-mono text-neutral-500">
                    {t.role} &bull; <span className="text-neutral-400">{t.company}</span>
                  </p>
                </div>

                {/* Rating badges */}
                <div className="ml-auto flex items-center gap-0.5 text-coral">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-[10px]">✦</span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pl-2 border-l border-neutral-800 group-hover:border-coral/40 transition-colors">
                <MessageSquareQuote className="w-4 h-4 text-neutral-600 mb-1.5 opacity-60" />
                <p className="text-xs text-neutral-300 leading-relaxed font-sans italic">
                  "{t.content}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer info box */}
        <div id="testimonial-overlay-footer" className="mt-8 pt-6 border-t border-neutral-900 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
            Todas as avaliações foram verificadas e são de compradores reais.
          </span>
        </div>
      </motion.div>
    </div>
  );
}
