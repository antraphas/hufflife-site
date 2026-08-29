import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_DATA, MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-20 bg-[#05070E] overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-gold-400" />
            <span>TRANSPARÊNCIA & CLAREZA</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Ficou com <span className="text-gradient-gold">Alguma Dúvida?</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Separamos as perguntas mais comuns de nossas clientes para você se sentir 100% segura e confiante antes do seu agendamento.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-2.5">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-obsidian-900 border border-gold-500/20 overflow-hidden transition-colors hover:border-gold-500/40"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-4.5 text-left flex items-center justify-between gap-4 select-none"
                >
                  <span className="font-serif font-bold text-base sm:text-lg text-slate-100">
                    {item.question}
                  </span>
                  <div className={`p-1 rounded-full bg-obsidian-850 text-gold-300 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-gold-500/20' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-gold-500/10 pt-3">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-10 text-center p-5 rounded-3xl bg-obsidian-900 border border-gold-500/20 max-w-xl mx-auto">
          <p className="text-xs text-slate-300 mb-3">
            Ainda tem dúvidas sobre algum procedimento ou quer agendar sua avaliação gratuita?
          </p>
          <a
            href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Tenho+uma+d%C3%BAvida+sobre+os+procedimentos+da+Huff+Life.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 text-xs font-bold shadow-md shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>Falar com Nossa Central no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
