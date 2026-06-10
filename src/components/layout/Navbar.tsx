import { Globe } from "lucide-react";

interface NavbarProps {
  onOpenGetStarted: () => void;
}

export function Navbar({ onOpenGetStarted }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#010408]/70 backdrop-blur-md border-b border-neutral-800/60 px-6 md:px-12 lg:px-16 py-4 flex items-center justify-between">
      <div className="font-display font-bold text-lg text-white flex items-center gap-2">
        <Globe className="w-5 h-5 text-coral" />
        <span>Aether<span className="text-coral">VR</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
        <a href="#inicio" className="hover:text-coral transition-colors">Início</a>
        <a href="#especificacoes" className="hover:text-coral transition-colors">Especificações</a>
        <a href="#reviews" className="hover:text-coral transition-colors">Avaliações</a>
      </div>
      <button onClick={onOpenGetStarted} className="px-5 py-2 rounded-full border border-coral/30 text-coral text-[10px] uppercase tracking-widest font-mono hover:bg-coral hover:text-black transition-colors cursor-pointer bg-coral/5 backdrop-blur-sm">
        Reservar
      </button>
    </nav>
  );
}
