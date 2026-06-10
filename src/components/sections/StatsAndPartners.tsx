import { motion } from "motion/react";
import { ArrowUpRight, User, Globe } from "lucide-react";
import { useCountUp } from "../../hooks/useCountUp";
import { partnersData } from "../../data/partners";
import { StatCard } from "../ui/StatCard";

interface StatsAndPartnersProps {
  onOpenProjects: () => void;
  onOpenTestimonials: () => void;
}

export function StatsAndPartners({ onOpenProjects, onOpenTestimonials }: StatsAndPartnersProps) {
  const projectsCount = useCountUp(150, 1500);
  const satisfactionCount = useCountUp(98, 1500);

  return (
    <footer id="reviews" className="relative z-10 w-full pt-4 pb-8 mt-auto flex flex-col gap-12 scroll-mt-20">
      <div className="max-w-6xl w-full">
        <div className="absolute bottom-20 -left-6 text-neutral-950 font-sans text-[11rem] md:text-[14rem] lg:text-[16rem] font-bold select-none pointer-events-none tracking-tighter leading-none opacity-20 outline-text z-0">
          AIM
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <StatCard
            delay={0.5}
            value={`${projectsCount}+`}
            label="Experiências em VR"
            Icon={ArrowUpRight}
            iconBgClass="border border-coral/20 bg-neutral-950/80"
            iconTextClass="text-coral"
            iconHoverClass="group-hover:bg-coral group-hover:text-white group-hover:border-coral"
            onClick={onOpenProjects}
            dotsCount={3}
          />

          <StatCard
            delay={0.6}
            value={`${satisfactionCount}%`}
            label="Satisfação dos usuários"
            Icon={User}
            iconBgClass="bg-coral shadow-sm shadow-coral/30"
            iconTextClass="text-white"
            iconHoverClass="group-hover:scale-110"
            onClick={onOpenTestimonials}
            dotsCount={2}
          />

          <StatCard
            delay={0.7}
            value="10M+"
            label="Horas em Mundos Virtuais"
            Icon={Globe}
            iconBgClass="bg-coral/10 shadow-sm shadow-coral/10"
            iconTextClass="text-coral"
            dotsCount={4}
          />
        </div>
      </div>

      <motion.div 
        id="partners-block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="max-w-6xl w-full text-left space-y-4"
      >
        <div className="w-full border-t border-neutral-900/60 pt-6 flex justify-start">
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
            Nossos Parceiros
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-x-8 gap-y-4 text-neutral-400 font-sans text-xs">
          {partnersData.map((partner) => (
            <div key={partner.id} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-help group" title={`${partner.name} Corporation`}>
              <partner.Logo className={!partner.isAnimatedDot ? "w-4 h-4 text-neutral-500 group-hover:text-coral transition-colors" : ""} />
              <span className="font-display font-medium tracking-tight">{partner.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
