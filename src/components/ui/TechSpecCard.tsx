import React from "react";
import type { TechSpecData } from "../../data/techSpecs";

interface TechSpecCardProps {
  spec: TechSpecData;
}

export const TechSpecCard: React.FC<TechSpecCardProps> = ({ spec }) => {
  const { Icon, title, description } = spec;
  
  return (
    <div className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col items-start text-left border border-neutral-800/60">
      <div className="w-12 h-12 rounded-full bg-coral/10 text-coral flex items-center justify-center mb-6">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-3xl font-display text-white mb-2">{title}</h3>
      <p className="text-xs text-neutral-400 font-sans leading-relaxed">
        {description}
      </p>
    </div>
  );
}
