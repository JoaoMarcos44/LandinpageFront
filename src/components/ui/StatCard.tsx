import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  delay: number;
  value: string | number;
  label: string;
  onClick?: () => void;
  Icon: LucideIcon;
  iconBgClass: string;
  iconTextClass: string;
  iconHoverClass?: string;
  dotsCount: number;
}

export function StatCard({
  delay,
  value,
  label,
  onClick,
  Icon,
  iconBgClass,
  iconTextClass,
  iconHoverClass,
  dotsCount,
}: StatCardProps) {
  const isClickable = !!onClick;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
      onClick={onClick}
      className={`glass-card glass-card-hover rounded-2xl p-6 text-left select-none group border border-neutral-800/60 ${isClickable ? "cursor-pointer" : "cursor-default"}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl md:text-4xl font-display font-medium text-coral text-glow tracking-tight">
          {value}
        </div>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${iconBgClass} ${iconTextClass} ${iconHoverClass || ""}`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="flex items-end justify-between mt-6">
        <span className="text-xs font-mono font-medium tracking-tight text-neutral-300">
          {label}
        </span>
        <div className="flex gap-1">
          {Array.from({ length: dotsCount }).map((_, idx) => (
            <span key={idx} className="w-1.5 h-1.5 rounded-full bg-neutral-850 border border-neutral-700/60" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
