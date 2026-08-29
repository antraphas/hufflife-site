import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, MessageCircle, ExternalLink, Search, ChevronRight, X, Check } from 'lucide-react';
import { UNITS_DATA } from '../../data/hufflifeData';
import { Unit } from '../../types';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUnit?: (unitId: string) => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose, onSelectUnit }) => {
  const [activeState, setActiveState] = useState<'RS' | 'PR' | 'SC' | 'SP' | 'RJ'>('RS');
  const [hoveredUnit, setHoveredUnit] = useState<Unit>(UNITS_DATA[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const stateTabs = [
    { code: 'RS' as const, name: 'Rio Grande do Sul', count: UNITS_DATA.filter((u) => u.state === 'RS').length },
    { code: 'PR' as const, name: 'Paraná', count: UNITS_DATA.filter((u) => u.state === 'PR').length },
    { code: 'SC' as const, name: 'Santa Catarina', count: UNITS_DATA.filter((u) => u.state === 'SC').length },
    { code: 'SP' as const, name: 'São Paulo', count: UNITS_DATA.filter((u) => u.state === 'SP').length },
    { code: 'RJ' as const, name: 'Rio de Janeiro', count: UNITS_DATA.filter((u) => u.state === 'RJ').length },
  ];

  const filteredUnits = UNITS_DATA.filter((u) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      return (
        u.name.toLowerCase().includes(term) ||
        u.city.toLowerCase().includes(term) ||
        u.neighborhood.toLowerCase().includes(term) ||
        u.address.toLowerCase().includes(term)
      );
    }
    return u.state === activeState;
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
            
            {/* MegaMenu Header Bar */}
            <div className="px-6 py-3.5 border-b border-gold-500/15 flex items-center justify-between bg-obsidian-950/80">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center border border-gold-500/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-slate-100 flex items-center gap-2">
                    <span>Nossas 20 Clínicas pelo Brasil</span>
                    <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30 font-semibold">
                      Rede Própria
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
                    placeholder="Buscar cidade, bairro ou rua..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-obsidian-900 border border-gold-500/20 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-gold-400 transition-all"
                  />
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-400 hover:text-white border border-gold-500/20 transition-colors"
                  aria-label="Fechar menu de clínicas"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* MegaMenu Content Grid (3 Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[520px] overflow-hidden">
              
              {/* Col 1: State Tabs (Left Navigation) */}
              <div className="lg:col-span-3 border-r border-gold-500/10 p-3 space-y-1.5 bg-obsidian-950/40">
                <span className="text-[10px] uppercase tracking-wider font-bold text-gold-400 px-2 py-1 block">
                  Estados Atendidos
                </span>

                {stateTabs.map((st) => {
                  const isActive = activeState === st.code && !searchTerm;
                  return (
                    <button
                      key={st.code}
                      onClick={() => {
                        setActiveState(st.code);
                        setSearchTerm('');
                        const firstInState = UNITS_DATA.find((u) => u.state === st.code);
                        if (firstInState) setHoveredUnit(firstInState);
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl text-left transition-all flex items-center justify-between group ${
                        isActive
                          ? 'bg-gold-500/20 text-gold-200 border border-gold-500/30'
                          : 'text-slate-300 hover:bg-gold-500/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                          isActive ? 'bg-gold-400 text-slate-950' : 'bg-obsidian-850 text-slate-400 group-hover:text-gold-300'
                        }`}>
                          {st.code}
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-slate-200 group-hover:text-gold-200">
                            {st.name}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {st.count} {st.count === 1 ? 'clínica' : 'clínicas'}
                          </div>
                        </div>
                      </div>

                      <ChevronRight className={`w-3.5 h-3.5 text-slate-500 group-hover:text-gold-300 transition-transform ${
                        isActive ? 'text-gold-400 translate-x-0.5' : ''
                      }`} />
                    </button>
                  );
                })}

                <div className="pt-3 border-t border-gold-500/10 px-2">
                  <div className="p-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-[11px] text-gold-300">
                    <span className="font-bold block text-gold-200">✨ Avaliação Gratuita</span>
                    Válida em todas as unidades com retoque incluso.
                  </div>
                </div>
              </div>

              {/* Col 2: Clinic Units List in Selected State */}
              <div className="lg:col-span-5 p-3.5 overflow-y-auto max-h-[520px] space-y-2">
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="text-xs font-bold text-slate-300">
                    {searchTerm ? `Resultados (${filteredUnits.length})` : `Clínicas em ${stateTabs.find(s => s.code === activeState)?.name}`}
                  </span>
                  <span className="text-[10px] text-champagne-400">
                    {filteredUnits.length} locais
                  </span>
                </div>

                <div className="space-y-1.5">
                  {filteredUnits.map((unit) => {
                    const isSelected = hoveredUnit.id === unit.id;
                    return (
                      <div
                        key={unit.id}
                        onMouseEnter={() => setHoveredUnit(unit)}
                        onClick={() => {
                          setHoveredUnit(unit);
                          if (onSelectUnit) onSelectUnit(unit.id);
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
                              {unit.name}
                            </h4>
                            {unit.badge && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-gold-500/15 text-gold-300 font-semibold border border-gold-500/25 shrink-0">
                                {unit.badge}
                              </span>
                            )}
                          </div>

                          <p className="text-[11px] text-slate-300 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-gold-400 shrink-0" />
                            <span className="truncate">{unit.address} {unit.complement ? `• ${unit.complement}` : ''}</span>
                          </p>

                          <div className="flex items-center gap-2 text-[10px] text-slate-400">
                            <span>{unit.schedule.split('|')[0]}</span>
                            <span>•</span>
                            <span className="text-champagne-300 font-mono">{unit.phone}</span>
                          </div>
                        </div>

                        <div className="shrink-0 pt-0.5">
                          <a
                            href={unit.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-all flex items-center gap-1"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>Chamar</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Col 3: Interactive Unit Preview Card (Right Showcase) */}
              <div className="lg:col-span-4 p-4 bg-obsidian-950/70 border-l border-gold-500/10 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gold-300 uppercase tracking-wider">
                      Detalhes da Unidade
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                      Aberta
                    </span>
                  </div>

                  {/* Unit Image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-obsidian-900 border border-gold-500/20">
                    <img
                      src={hoveredUnit.image}
                      alt={hoveredUnit.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/unidade-canoas.png';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-2.5 left-3 right-3">
                      <div className="text-sm font-bold text-white font-serif">{hoveredUnit.name}</div>
                      <div className="text-[11px] text-champagne-300">{hoveredUnit.city} • {hoveredUnit.stateName}</div>
                    </div>
                  </div>

                  {/* Detailed Info */}
                  <div className="p-3 rounded-xl bg-obsidian-900/90 border border-gold-500/15 space-y-2 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Endereço:</span>
                      <strong className="text-slate-200 block text-xs">{hoveredUnit.address}</strong>
                      {hoveredUnit.complement && (
                        <span className="text-slate-400 text-[10px]">{hoveredUnit.complement} - {hoveredUnit.neighborhood}</span>
                      )}
                    </div>

                    <div className="pt-1.5 border-t border-gold-500/10">
                      <span className="text-slate-400 block text-[10px]">Horários:</span>
                      <span className="text-slate-200 text-[11px]">{hoveredUnit.schedule}</span>
                    </div>

                    <div className="pt-1.5 border-t border-gold-500/10 flex items-center justify-between">
                      <div>
                        <span className="text-slate-400 block text-[10px]">WhatsApp:</span>
                        <span className="text-emerald-400 font-mono font-bold text-xs">{hoveredUnit.phone}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Atendimento Imediato</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="pt-3 grid grid-cols-2 gap-2 mt-2">
                  <a
                    href={hoveredUnit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-200 text-xs font-semibold border border-gold-500/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Ver no Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={hoveredUnit.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

            {/* MegaMenu Bottom Footer Bar */}
            <div className="px-6 py-2.5 bg-obsidian-950 border-t border-gold-500/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Central de Agendamento: <strong>(51) 99334-5221</strong></span>
              </div>
              <a
                href="#unidades"
                onClick={onClose}
                className="text-gold-300 hover:text-gold-100 underline font-semibold transition-colors text-xs"
              >
                Ver todas as 20 clínicas na página completa →
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
