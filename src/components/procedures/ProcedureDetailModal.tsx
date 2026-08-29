import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Clock, ShieldCheck, Sparkles, MessageCircle, Heart, ArrowRight } from 'lucide-react';
import { Procedure } from '../../types';
import { MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';

interface ProcedureDetailModalProps {
  procedure: Procedure | null;
  onClose: () => void;
}

export const ProcedureDetailModal: React.FC<ProcedureDetailModalProps> = ({ procedure, onClose }) => {
  if (!procedure) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, type: 'spring', damping: 25 }}
          className="relative w-full max-w-2xl bg-[#0B0F19] glass-panel rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full glass-panel hover:bg-gold-500/20 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Pill */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-bold border border-gold-500/30 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              {procedure.badge || 'Procedimento Exclusivo'}
            </span>
            <span className="text-xs text-slate-400 font-medium">Huff Life Estética</span>
          </div>

          {/* Title & Subtitle */}
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 leading-tight">
            {procedure.title}
          </h2>
          <p className="text-sm text-champagne-300 mt-1">{procedure.subtitle}</p>

          {/* Procedure Image Banner */}
          <div className="relative rounded-2xl overflow-hidden aspect-[16/8] bg-obsidian-900 my-5 border border-gold-500/20">
            <img
              src={procedure.image}
              alt={procedure.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = '/assets/proc-preenchimento-labial-facial.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
            
            {/* Price overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-3 rounded-xl glass-panel bg-obsidian-950/80">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Investimento Especial</span>
                <span className="text-xl font-serif font-bold text-gradient-gold">{procedure.price}</span>
              </div>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                Menor Preço do Brasil 🇧🇷
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <div>
              <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider mb-1">Sobre o Procedimento</h4>
              <p>{procedure.description}</p>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-obsidian-850/80 border border-gold-500/15 text-xs">
              <div>
                <span className="text-slate-400 block flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gold-400" /> Duração:
                </span>
                <span className="font-semibold text-slate-200">{procedure.duration}</span>
              </div>
              <div>
                <span className="text-slate-400 block flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> Conforto:
                </span>
                <span className="font-semibold text-slate-200">{procedure.anesthesia}</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-slate-400 block flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-gold-400" /> Resultados:
                </span>
                <span className="font-semibold text-slate-200">{procedure.resultsTimeline}</span>
              </div>
            </div>

            {/* Indications */}
            <div>
              <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider mb-2">Para quem é indicado:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {procedure.indications.map((ind, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider mb-2">Principais Benefícios:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {procedure.benefits.map((ben, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-4 border-t border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-400">Avaliação Biomédica Gratuita</span>
              <div className="text-sm font-semibold text-slate-200">Sem compromisso em qualquer unidade</div>
            </div>

            <a
              href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+o+procedimento:+${encodeURIComponent(
                procedure.title
              )}+por+${encodeURIComponent(procedure.price)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Agendar no WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
