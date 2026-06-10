import { motion } from "motion/react";
import { Globe, ArrowRight } from "lucide-react";
import { AvatarStack, avatarData } from "../ui/AvatarStack";

interface HeroProps {
  onOpenGetStarted: () => void;
}

export function Hero({ onOpenGetStarted }: HeroProps) {
  return (
    <>
      {/* 1. TOP NAV / HEADER METADATA AREA */}
      <header id="inicio" className="relative z-10 w-full flex items-start justify-between mt-20 scroll-mt-32">
        <motion.div 
          id="top-brand"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-start gap-3"
        >
          {/* Wireframe globe icon with ambient glow pulsing */}
          <div className="relative p-1 rounded-full border border-neutral-800/80 bg-neutral-950/40">
            <Globe className="w-5 h-5 text-neutral-400 animate-spin-slow hover:text-coral transition-colors" />
            <div className="absolute inset-0 bg-coral/10 rounded-full blur-sm animate-pulse pointer-events-none" />
          </div>
          <div className="text-left">
            <p className="text-[10.5px] font-mono font-medium text-coral uppercase tracking-widest leading-normal text-glow">
              # SESSÃO_VR_ATIVA
            </p>
            <p className="text-[10.5px] font-mono text-neutral-400 leading-normal">
              // Feito para humanos &bull; VR.OS
            </p>
          </div>
        </motion.div>

        {/* Floating status tag - subtle & pristine */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-800/80 bg-neutral-950/40"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-coral"></span>
          </span>
          <span className="font-mono text-[9.5px] tracking-wider text-neutral-400 uppercase">
            Sistema Online &bull; v2.4.0
          </span>
        </motion.div>
      </header>

      {/* 2. BODY CONTENT - LARGE TYPOGRAPHY & CONVERSATION AREA */}
      <main id="app-main-content" className="relative z-10 my-auto py-12 md:py-20 max-w-4xl text-left select-text">
        <div className="space-y-6 md:space-y-8">
          
          {/* Headline Container Styled for Futuristic VR Glasses HUD */}
          <motion.h1 
            id="main-heading"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="text-[44px] sm:text-6xl md:text-7xl lg:text-8xl font-light font-sans tracking-tighter leading-[0.95] text-white flex flex-col"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400">Realidade Virtual</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-white/90">Além da Imaginação</span>
            <span className="flex flex-wrap items-baseline gap-x-4">
              <span className="text-neutral-400">Sem</span>
              <span className="font-mono text-coral font-bold tracking-wide text-glow inline-block hover:scale-[1.03] hover:brightness-125 transition-all duration-300 uppercase">
                [ Limites_ ]
              </span>
            </span>
          </motion.h1>

          {/* Subheading / Paragraph */}
          <motion.p 
            id="sub-heading"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-neutral-300 font-sans font-light tracking-wide leading-relaxed max-w-xl md:max-w-2xl"
          >
            Desenvolvemos óculos de realidade virtual imersivos, combinando lentes de altíssima fidelidade com conforto absoluto para você explorar novos mundos.
          </motion.p>

          {/* Call to Action Container */}
          <motion.div 
            id="cta-section-wrapper"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 pt-4"
          >
            <div className="flex flex-col gap-2.5">
              {/* Pulsing Pill CTA Button */}
              <button
                id="get-started-cta"
                onClick={onOpenGetStarted}
                className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-coral to-coral-dark hover:brightness-110 hover:shadow-[0_0_25px_rgba(255,68,26,0.35)] transition-all duration-300 rounded-full pl-6 pr-2 py-2 w-fit cursor-pointer active:scale-95 shadow-lg"
              >
                <span className="text-white text-xs font-mono tracking-widest uppercase">
                  Garanta o seu
                </span>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:translate-x-1 transition-transform duration-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
                <div className="pl-4 flex flex-col gap-1.5 mt-1">
                  <div className="text-[11px] font-mono text-neutral-200">
                    A partir de <span className="text-white font-bold text-xs tracking-tight">R$ 3.499</span>
                  </div>
                  <div className="text-[9px] font-mono text-coral uppercase tracking-widest font-bold">
                    Apenas <span className="text-white animate-pulse">47 unidades</span> no lote inicial
                  </div>
                </div>
            </div>

            <AvatarStack 
              avatars={avatarData} 
              labelTop="Junte-se a 1M+ de exploradores" 
              labelBottom="no metaverso." 
            />

          </motion.div>
        </div>
      </main>
    </>
  );
}
