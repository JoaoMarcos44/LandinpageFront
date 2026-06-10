import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, Send, CheckCircle, ShieldAlert, ArrowRight, Layers } from "lucide-react";

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GetStartedModal({ isOpen, onClose }: GetStartedModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    concept: "",
    goal: "Interactive Web Experience"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketId, setTicketId] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.concept) {
      alert("Please populate all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate real local database queue injection
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const generatedId = "HUMAN-" + Math.floor(100000 + Math.random() * 900000);
      setTicketId(generatedId);
    }, 1200);
  };

  return (
    <div id="get-started-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans overflow-y-auto">
      {/* Background Dim */}
      <motion.div
        id="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-xl cursor-pointer"
      />

      {/* Modal Box */}
      <motion.div
        id="modal-box"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", damping: 30, stiffness: 220 }}
        className="relative w-full max-w-lg bg-[#080808] border border-neutral-800/80 rounded-2xl p-6 md:p-8 shadow-2xl z-10 overflow-hidden"
      >
        {/* Subtle top ambient red gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-transparent via-coral to-transparent opacity-65" />

        {/* Close Button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full border border-neutral-900 bg-neutral-950/60 text-neutral-400 hover:text-white hover:border-neutral-800 cursor-pointer transition-all"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form
              key="start-form"
              id="start-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-5"
            >
              <div>
                <div className="flex items-center gap-1.5 text-coral font-mono text-[10px] uppercase tracking-widest text-glow mb-1">
                  <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>Lista de Espera VIP</span>
                </div>
                <h3 className="text-2xl font-light tracking-tight text-white font-display">
                  Reserve seu Headset VR
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Garanta acesso antecipado à próxima geração de óculos de realidade virtual. Estoque inicial limitado.
                </p>
              </div>

              {/* Form Grid */}
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label id="lbl-name" className="block text-[10.5px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Seu Nome <span className="text-coral">*</span>
                    </label>
                    <input
                      id="input-name"
                      type="text"
                      required
                      placeholder="e.g. Liam Sterling"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-coral transition-colors placeholder:text-neutral-600 font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label id="lbl-email" className="block text-[10.5px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Seu Email <span className="text-coral">*</span>
                    </label>
                    <input
                      id="input-email"
                      type="email"
                      required
                      placeholder="e.g. liam@workspace.co"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-coral transition-colors placeholder:text-neutral-600 font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Company field */}
                  <div>
                    <label id="lbl-company" className="block text-[10.5px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      País / Região
                    </label>
                    <input
                      id="input-company"
                      type="text"
                      placeholder="e.g. Brasil"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-coral transition-colors placeholder:text-neutral-600 font-sans"
                    />
                  </div>

                  {/* Goal Dropdown */}
                  <div>
                    <label id="lbl-goal" className="block text-[10.5px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Uso Principal
                    </label>
                    <select
                      id="select-goal"
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-coral transition-colors font-sans cursor-pointer appearance-none"
                    >
                      <option>Jogos e Entretenimento</option>
                      <option>Produtividade e Trabalho</option>
                      <option>Desenvolvimento e Design</option>
                      <option>Simuladores e Treinamento</option>
                    </select>
                  </div>
                </div>

                {/* Brief field */}
                <div>
                  <label id="lbl-brief" className="block text-[10.5px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                    O que você mais quer experimentar? <span className="text-coral">*</span>
                  </label>
                  <textarea
                    id="textarea-brief"
                    required
                    rows={3}
                    placeholder="Descreva quais jogos, apps ou experiências você está mais ansioso para testar no mundo virtual..."
                    value={formData.concept}
                    onChange={(e) => setFormData({ ...formData, concept: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-coral transition-colors placeholder:text-neutral-600 font-sans resize-none"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div id="modal-submit-container" className="pt-3 flex items-center justify-between border-t border-neutral-900">
                <span className="text-[10px] font-mono text-neutral-500 max-w-[180px] leading-tight">
                  Ao confirmar, você garante seu lugar na fila de pré-venda.
                </span>
                <button
                  id="submit-proposal-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-gradient-to-r from-coral to-coral-dark text-white text-xs font-mono tracking-wider rounded-lg flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Reservando...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirmar Reserva</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          ) : (
            /* Success screen state */
            <motion.div
              key="success-card"
              id="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 25 }}
              className="text-center py-6 space-y-6"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-coral/10 border border-coral/30 flex items-center justify-center text-coral shadow-inner">
                <CheckCircle className="w-6 h-6 animate-bounce" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-display font-medium text-white tracking-tight">
                  Reserva Confirmada!
                </h3>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                  Obrigado, <strong className="text-white">{formData.name}</strong>. Sua reserva foi registrada em nosso sistema. Você receberá um email com os detalhes para experimentar: <span className="text-neutral-200">"{formData.concept.slice(0, 40)}..."</span>.
                </p>
              </div>

              {/* Receipt Ticket Box */}
              <div id="ticket-info-box" className="p-4 rounded-xl border border-neutral-800/80 bg-neutral-950 font-mono text-left max-w-sm mx-auto space-y-2">
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>CÓDIGO DE RESERVA</span>
                  <span className="text-coral font-bold">{ticketId}</span>
                </div>
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>USO PRINCIPAL</span>
                  <span className="text-neutral-300">{formData.goal}</span>
                </div>
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>POSIÇÃO NA FILA</span>
                  <span className="text-white">Active #04</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="success-dismiss-btn"
                  onClick={onClose}
                  className="px-5 py-2 border border-neutral-800 text-[11px] font-mono text-neutral-400 hover:text-white hover:border-neutral-700 hover:bg-neutral-900/40 rounded-lg transition-colors cursor-pointer"
                >
                  Voltar ao Início
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
