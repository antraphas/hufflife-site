import React, { useState } from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import { PROCEDURES_DATA } from '../../data/hufflifeData';
import { Procedure } from '../../types';
import { ProcedureCard } from './ProcedureCard';
import { ProcedureDetailModal } from './ProcedureDetailModal';

export const ProcedureShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null);

  const categories = [
    { id: 'todos', label: 'Todos os Procedimentos' },
    { id: 'rejuvenescimento', label: 'Rejuvenescimento & Botox' },
    { id: 'facial', label: 'Harmonização & Preenchimento' },
    { id: 'combos', label: 'Combos Especiais', badge: 'PROMO' },
    { id: 'corporal', label: 'Corporal & Emagrecimento' },
  ];

  const filteredProcedures = activeCategory === 'todos'
    ? PROCEDURES_DATA
    : PROCEDURES_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="procedimentos" className="relative py-20 bg-[#070A12] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>EXCELÊNCIA & VALOR ACESSÍVEL</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Procedimentos Estéticos Queridinhos{' '}
            <span className="text-gradient-gold block mt-1">Clínica Huff Life ✨</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Descubra tratamentos avançados de harmonização facial, bioestimuladores, preenchimentos e tecnologias consagradas com o menor preço garantido do Brasil e retoque incluso.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 shadow-md shadow-gold-500/20'
                    : 'bg-obsidian-850 text-slate-300 hover:text-white border border-gold-500/15 hover:border-gold-500/30'
                }`}
              >
                <span>{cat.label}</span>
                {cat.badge && (
                  <span className="text-[9px] uppercase px-1.5 py-0.5 rounded-full bg-roseGold-500 text-white font-extrabold">
                    {cat.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Procedures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredProcedures.map((procedure) => (
            <ProcedureCard
              key={procedure.id}
              procedure={procedure}
              onSelect={(p) => setSelectedProcedure(p)}
            />
          ))}
        </div>

        {/* Bottom Assurance Note */}
        <div className="mt-12 p-5 rounded-3xl bg-obsidian-900 border border-gold-500/20 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center shrink-0 border border-gold-500/30">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-100">Não sabe qual procedimento escolher?</h4>
              <p className="text-[11px] text-slate-400">Nossas biomédicas realizam um diagnóstico facial gratuito.</p>
            </div>
          </div>
          <a
            href="#quiz-protocolo"
            className="px-4 py-2 text-xs font-bold text-gold-200 hover:text-white bg-gold-500/10 hover:bg-gold-500/20 rounded-xl border border-gold-500/30 transition-all shrink-0"
          >
            Fazer Quiz de Beleza →
          </a>
        </div>

      </div>

      {/* Detail Modal */}
      <ProcedureDetailModal
        procedure={selectedProcedure}
        onClose={() => setSelectedProcedure(null)}
      />
    </section>
  );
};
