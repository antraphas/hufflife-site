import React from 'react';
import { Sparkles, Check, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { Procedure } from '../../types';
import { MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';

interface ProcedureCardProps {
  procedure: Procedure;
  onSelect: (procedure: Procedure) => void;
}

export const ProcedureCard: React.FC<ProcedureCardProps> = ({ procedure, onSelect }) => {
  return (
    <div className="bg-obsidian-900/90 glass-panel-hover rounded-3xl p-5 flex flex-col justify-between relative group border border-gold-500/20">
      <div>
        {/* Image Container with Badge */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-obsidian-950 mb-4 border border-gold-500/10">
          <img
            src={procedure.image}
            alt={procedure.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = '/assets/proc-preenchimento-labial-facial.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D17] via-transparent to-black/20" />

          {/* Badge */}
          {procedure.badge && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-obsidian-950/90 border border-gold-500/30 text-gold-300 text-[10px] font-bold shadow-sm">
              {procedure.badge}
            </div>
          )}

          {/* Duration Pill */}
          <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-full bg-obsidian-950/90 border border-slate-700 text-slate-300 text-[10px] font-medium flex items-center gap-1">
            <Clock className="w-3 h-3 text-gold-400" />
            <span>{procedure.duration}</span>
          </div>
        </div>

        {/* Highlight Tag */}
        <div className="text-[11px] font-bold text-gold-400 uppercase tracking-wider mb-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-gold-400" />
          <span>{procedure.highlightText}</span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-lg font-serif font-bold text-slate-100 group-hover:text-gold-200 transition-colors line-clamp-1">
          {procedure.title}
        </h3>
        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
          {procedure.subtitle}
        </p>

        {/* Benefits bullets */}
        <div className="mt-4 space-y-1.5 pt-3 border-t border-gold-500/10">
          {procedure.benefits.slice(0, 3).map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Price & CTAs */}
      <div className="mt-5 pt-4 border-t border-gold-500/15">
        <div className="flex items-baseline justify-between mb-3">
          <div>
            {procedure.originalPrice && (
              <span className="text-xs text-slate-500 line-through block">
                {procedure.originalPrice}
              </span>
            )}
            <div className="text-2xl font-serif font-extrabold text-gradient-gold">
              {procedure.price}
            </div>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            {procedure.installments || 'em até 12x'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelect(procedure)}
            className="py-2 px-3 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-200 hover:text-gold-200 text-xs font-semibold border border-gold-500/20 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Detalhes</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <a
            href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+o+procedimento:+${encodeURIComponent(
              procedure.title
            )}+por+${encodeURIComponent(procedure.price)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
            <span>Agendar</span>
          </a>
        </div>
      </div>
    </div>
  );
};
