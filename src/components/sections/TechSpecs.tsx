import { techSpecsData } from "../../data/techSpecs";
import { TechSpecCard } from "../ui/TechSpecCard";

export function TechSpecs() {
  return (
    <section id="especificacoes" className="relative z-10 w-full py-16 md:py-20 border-t border-neutral-900/60 mt-12 scroll-mt-20">
      <div className="max-w-6xl">
        <div className="text-left mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-light text-white tracking-tight mb-4">
            Engenharia de <span className="text-coral">Próxima Geração</span>
          </h2>
          <p className="text-neutral-400 font-sans max-w-2xl text-sm md:text-base leading-relaxed">
            Hardware desenvolvido para imersão total. Cada milímetro foi otimizado para o máximo de performance, leveza e conforto absoluto.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {techSpecsData.map((spec) => (
            <TechSpecCard key={spec.id} spec={spec} />
          ))}
        </div>
      </div>
    </section>
  );
}
