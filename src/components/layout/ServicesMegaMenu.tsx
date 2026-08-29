import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Clock, ShieldCheck, CheckCircle2, MessageCircle, X, Search, ChevronRight } from 'lucide-react';
import { PROCEDURES_DATA, MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';
import { Procedure } from '../../types';

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (service: Procedure) => void;
}

export const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({
  isOpen,
  onClose,
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [hoveredService, setHoveredService] = useState<Procedure>(PROCEDURES_DATA[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'todos', label: 'Todos os Serviços', count: PROCEDURES_DATA.length },
    { id: 'rejuvenescimento', label: 'Rejuvenescimento & Botox', count: PROCEDURES_DATA.filter(p => p.category === 'rejuvenescimento').length },
    { id: 'facial', label: 'Harmonização & Preenchimento', count: PROCEDURES_DATA.filter(p => p.category === 'facial').length },
    { id: 'combos', label: 'Combos Especiais', count: PROCEDURES_DATA.filter(p => p.category === 'combos').length, badge: 'PROMO' },
    { id: 'corporal', label: 'Corporal & Emagrecimento', count: PROCEDURES_DATA.filter(p => p.category === 'corporal').length },
  ];

  const filteredServices = PROCEDURES_DATA.filter((p) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      return (
        p.title.toLowerCase().includes(term) ||
        p.subtitle.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      );
    }
    if (activeCategory === 'todos') return true;
    return p.category === activeCategory;
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 top-[96px] z-50 overflow-hidden flex flex-col justify-start">
        {/* Dark solid backdrop that blocks background interactions and scrolling */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* MegaMenu Container Panel */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-2 z-10"
        >
          <div className="bg-[#090C16] rounded-3xl border border-gold-500/30 shadow-2xl overflow-hidden">
            
            {/* Header Bar */}
            <div className="px-6 py-3.5 border-b border-gold-500/15 flex items-center justify-between bg-obsidian-950/80">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center border border-gold-500/30">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-slate-100 flex items-center gap-2">
                    <span>Menu de Serviços & Procedimentos Clínicos</span>
                    <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30 font-semibold">
                      Páginas Dedicadas
                    </span>
                  </h3>
                </div>
              </div>

              {/* Search & Close */}
              <div className="flex items-center gap-3">
                <div className="relative w-56 sm:w-72 hidden sm:block">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar procedimento..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-obsidian-900 border border-gold-500/20 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-gold-400 transition-all"
                  />
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-400 hover:text-white border border-gold-500/20 transition-colors"
                  aria-label="Fechar menu de serviços"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Grid 3 Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[520px] overflow-hidden">
              
              {/* Col 1: Categories */}
              <div className="lg:col-span-3 border-r border-gold-500/10 p-3 space-y-1.5 bg-obsidian-950/40">
                <span className="text-[10px] uppercase tracking-wider font-bold text-gold-400 px-2 py-1 block">
                  Categorias de Tratamento
                </span>

                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id && !searchTerm;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setSearchTerm('');
                        const firstInCat = cat.id === 'todos'
                          ? PROCEDURES_DATA[0]
                          : PROCEDURES_DATA.find((p) => p.category === cat.id);
                        if (firstInCat) setHoveredService(firstInCat);
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl text-left transition-all flex items-center justify-between group ${
                        isActive
                          ? 'bg-gold-500/20 text-gold-200 border border-gold-500/30'
                          : 'text-slate-300 hover:bg-gold-500/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-200 group-hover:text-gold-200">
                          {cat.label}
                        </span>
                        {cat.badge && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-roseGold-500 text-white">
                            {cat.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-400">{cat.count}</span>
                        <ChevronRight className={`w-3.5 h-3.5 text-slate-500 group-hover:text-gold-300 transition-transform ${
                          isActive ? 'text-gold-400 translate-x-0.5' : ''
                        }`} />
                      </div>
                    </button>
                  );
                })}

                <div className="pt-3 border-t border-gold-500/10 px-2">
                  <div className="p-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-[11px] text-gold-300">
                    <span className="font-bold block text-gold-200">🏆 Menor Preço do Brasil</span>
                    Toxina Botulínica R$ 549,90 com retorno e retoque garantidos.
                  </div>
                </div>
              </div>

              {/* Col 2: Services List */}
              <div className="lg:col-span-5 p-3.5 overflow-y-auto max-h-[520px] space-y-2">
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="text-xs font-bold text-slate-300">
                    {searchTerm ? `Resultados (${filteredServices.length})` : `Procedimentos Disponíveis`}
                  </span>
                  <span className="text-[10px] text-champagne-400">
                    Clique para abrir a página dedicada
                  </span>
                </div>

                <div className="space-y-1.5">
                  {filteredServices.map((service) => {
                    const isSelected = hoveredService.id === service.id;
                    return (
                      <div
                        key={service.id}
                        onMouseEnter={() => setHoveredService(service)}
                        onClick={() => {
                          onSelectService(service);
                          onClose();
                        }}
                        className={`p-3 rounded-xl transition-all cursor-pointer border flex items-start justify-between gap-2.5 ${
                          isSelected
                            ? 'bg-obsidian-800/90 border-gold-500/40 shadow-sm'
                            : 'bg-obsidian-900/60 hover:bg-obsidian-850 border-gold-500/10'
                        }`}
                      >
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-xs font-bold text-slate-100 hover:text-gold-300 transition-colors truncate">
                              {service.title}
                            </h4>
                            {service.badge && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-gold-500/15 text-gold-300 font-semibold border border-gold-500/25 shrink-0">
                                {service.badge}
                              </span>
                            )}
                          </div>

                          <p className="text-[11px] text-slate-300 truncate">
                            {service.subtitle}
                          </p>

                          <div className="flex items-center gap-2 text-[10px] text-slate-400 pt-0.5">
                            <span className="text-gold-400 font-bold font-serif">{service.price}</span>
                            <span>•</span>
                            <span className="text-slate-400">{service.duration}</span>
                          </div>
                        </div>

                        <div className="shrink-0 pt-0.5">
                          <span className="px-2.5 py-1 rounded-lg bg-gold-500/15 hover:bg-gold-500/30 text-gold-300 text-[11px] font-bold transition-all flex items-center gap-1 border border-gold-500/25">
                            <span>Ver Página</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Col 3: Interactive Service Preview Card */}
              <div className="lg:col-span-4 p-4 bg-obsidian-950/70 border-l border-gold-500/10 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gold-300 uppercase tracking-wider">
                      Prévia do Procedimento
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                      Disponível nas 20 Clínicas
                    </span>
                  </div>

                  {/* Service Image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-obsidian-900 border border-gold-500/20">
                    <img
                      src={hoveredService.image}
                      alt={hoveredService.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/proc-preenchimento-labial-facial.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-baseline justify-between">
                      <div>
                        <div className="text-sm font-bold text-white font-serif">{hoveredService.title}</div>
                        <div className="text-[11px] text-champagne-300 font-medium">{hoveredService.highlightText}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-gradient-gold font-serif">{hoveredService.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary bullets */}
                  <div className="p-3 rounded-xl bg-obsidian-900/90 border border-gold-500/15 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-[11px] text-slate-300">
                      <span className="text-slate-400">Duração média:</span>
                      <strong className="text-slate-200">{hoveredService.duration}</strong>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-300 border-t border-gold-500/10 pt-1.5">
                      <span className="text-slate-400">Conforto / Anestésico:</span>
                      <strong className="text-slate-200">{hoveredService.anesthesia}</strong>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-300 border-t border-gold-500/10 pt-1.5">
                      <span className="text-slate-400">Resultados visíveis:</span>
                      <strong className="text-emerald-400">{hoveredService.resultsTimeline}</strong>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="pt-3 grid grid-cols-2 gap-2 mt-2">
                  <button
                    onClick={() => {
                      onSelectService(hoveredService);
                      onClose();
                    }}
                    className="py-2 px-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <span>Abrir Página</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+o+procedimento:+${encodeURIComponent(
                      hoveredService.title
                    )}+por+${encodeURIComponent(hoveredService.price)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Bottom Footer */}
            <div className="px-6 py-2.5 bg-obsidian-950 border-t border-gold-500/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Avaliação Biomédica Presencial Gratuita em qualquer uma das 20 clínicas</span>
              </div>
              <a
                href="#procedimentos"
                onClick={onClose}
                className="text-gold-300 hover:text-gold-100 underline font-semibold transition-colors text-xs"
              >
                Ver vitrine resumida na página inicial →
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
