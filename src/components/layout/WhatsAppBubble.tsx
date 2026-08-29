import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, MapPin, Sparkles, Phone, ArrowUpRight } from 'lucide-react';
import { MAIN_WHATSAPP_PHONE, MAIN_WHATSAPP_FORMATTED, UNITS_DATA } from '../../data/hufflifeData';

export const WhatsAppBubble: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedState, setSelectedState] = useState<'ALL' | 'RS' | 'PR' | 'SC' | 'SP' | 'RJ'>('ALL');

  const filteredUnits = selectedState === 'ALL'
    ? UNITS_DATA.slice(0, 6)
    : UNITS_DATA.filter(u => u.state === selectedState);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Concierge Dialog Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.25, type: 'spring', damping: 25 }}
            className="mb-4 w-80 sm:w-96 glass-panel rounded-3xl p-5 shadow-2xl border border-gold-500/30 bg-[#0A0E18]/95 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gold-500/15">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white shadow-lg">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-obsidian-950 rounded-full animate-ping" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-obsidian-950 rounded-full" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                    <span>Concierge Huff Life</span>
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  </h4>
                  <p className="text-[11px] text-emerald-400 font-medium">Online para te atender agora</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="py-3 space-y-3">
              <div className="bg-obsidian-800/80 rounded-2xl p-3 border border-gold-500/10 text-xs text-slate-200">
                👋 Olá! Seja muito bem-vinda à Huff Life. Escolha abaixo como deseja ser atendida:
              </div>

              {/* Direct Booking Central */}
              <a
                href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o+gratuita+na+Huff+Life.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs flex items-center justify-between shadow-lg shadow-emerald-500/20 transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Central: Avaliação Gratuita</span>
                </div>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Unit Quick Route */}
              <div className="pt-2 border-t border-gold-500/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-gold-300 uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gold-400" />
                    <span>Falar com uma Unidade</span>
                  </span>
                  <a href="#unidades" onClick={() => setIsOpen(false)} className="text-[10px] text-slate-400 hover:text-gold-200 underline">
                    Ver 20 clínicas
                  </a>
                </div>

                {/* State selector chips */}
                <div className="flex gap-1 overflow-x-auto pb-1 mb-2 scrollbar-none">
                  {(['ALL', 'RS', 'PR', 'SC', 'SP', 'RJ'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setSelectedState(st)}
                      className={`text-[10px] px-2 py-0.5 rounded-md font-semibold transition-all ${
                        selectedState === st
                          ? 'bg-gold-400 text-slate-950 shadow-sm'
                          : 'bg-obsidian-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {st === 'ALL' ? 'Principais' : st}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {filteredUnits.map((unit) => (
                    <a
                      key={unit.id}
                      href={unit.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-obsidian-850 hover:bg-gold-500/15 border border-gold-500/10 hover:border-gold-500/30 flex items-center justify-between text-xs transition-all group"
                    >
                      <div>
                        <div className="font-semibold text-slate-200 group-hover:text-gold-200">{unit.name}</div>
                        <div className="text-[10px] text-slate-400">{unit.city} - {unit.state}</div>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-400 group-hover:text-emerald-300">
                        Chamar →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Phone info */}
            <div className="pt-2 text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
              <Phone className="w-3 h-3 text-gold-400" />
              <span>Central: {MAIN_WHATSAPP_FORMATTED}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-4 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all flex items-center justify-center"
        aria-label="Abrir atendimento no WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-gold-500 text-[9px] font-bold text-slate-950 items-center justify-center">1</span>
        </span>
        <MessageCircle className="w-7 h-7" />
        <span className="sr-only">Atendimento WhatsApp Huff Life</span>
      </motion.button>
    </div>
  );
};
