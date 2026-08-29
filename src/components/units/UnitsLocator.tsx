import React, { useState } from 'react';
import { MapPin, Search, Compass } from 'lucide-react';
import { UNITS_DATA } from '../../data/hufflifeData';
import { UnitCard } from './UnitCard';

export const UnitsLocator: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('TODOS');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const stateTabs = [
    { id: 'TODOS', label: 'Todas as Clínicas (20)' },
    { id: 'RS', label: 'Rio Grande do Sul (11)' },
    { id: 'PR', label: 'Paraná (3)' },
    { id: 'SC', label: 'Santa Catarina (1)' },
    { id: 'SP', label: 'São Paulo (1)' },
    { id: 'RJ', label: 'Rio de Janeiro (2)' },
  ];

  const filteredUnits = UNITS_DATA.filter((unit) => {
    const matchesState = selectedState === 'TODOS' || unit.state === selectedState;
    const matchesSearch =
      unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.neighborhood.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.address.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <section id="unidades" className="relative py-20 bg-[#06080E] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>REDE PRÓPRIA COM 20 CLÍNICAS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Nossas <span className="text-gradient-gold">Unidades no Brasil</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Ambientes acolhedores, tecnologia de última geração e equipe de excelência perto de você no Rio Grande do Sul, Paraná, Santa Catarina, São Paulo e Rio de Janeiro.
          </p>

          {/* Search bar & State filters */}
          <div className="pt-4 space-y-3">
            
            {/* Search Input */}
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por cidade, bairro ou rua..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-obsidian-900 border border-gold-500/20 text-slate-100 placeholder-slate-400 text-xs focus:outline-none focus:border-gold-400 transition-all"
              />
            </div>

            {/* State Filter Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {stateTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedState(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedState === tab.id
                      ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 shadow-md shadow-gold-500/20'
                      : 'bg-obsidian-850 text-slate-300 hover:text-white border border-gold-500/15 hover:border-gold-500/30'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Units Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredUnits.map((unit) => (
            <UnitCard key={unit.id} unit={unit} />
          ))}
        </div>

        {filteredUnits.length === 0 && (
          <div className="text-center py-12 bg-obsidian-900 rounded-3xl border border-gold-500/20 max-w-md mx-auto space-y-3">
            <MapPin className="w-8 h-8 text-gold-400 mx-auto" />
            <h4 className="text-base font-bold text-slate-100">Nenhuma unidade encontrada</h4>
            <p className="text-xs text-slate-400">Tente buscar por outro termo ou selecione todas as unidades.</p>
            <button
              onClick={() => {
                setSelectedState('TODOS');
                setSearchTerm('');
              }}
              className="px-4 py-2 rounded-xl bg-gold-500/20 text-gold-200 text-xs font-semibold hover:bg-gold-500/30 transition-all"
            >
              Limpar Filtros
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
