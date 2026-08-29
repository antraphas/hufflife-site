import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ZoomIn, X, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { BEFORE_AFTER_DATA, MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';
import { BeforeAfterItem } from '../../types';
import { BeforeAfterSlider } from './BeforeAfterSlider';

export const ResultsGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [zoomedItem, setZoomedItem] = useState<BeforeAfterItem | null>(null);

  const categories = [
    { id: 'todos', label: 'Todos os Resultados' },
    { id: 'labial', label: 'Preenchimento Labial' },
    { id: 'mento', label: 'Mento (Queixo)' },
    { id: 'mandibula', label: 'Mandíbula' },
    { id: 'bigode-chines', label: 'Bigode Chinês' },
  ];

  const filteredItems = selectedCategory === 'todos'
    ? BEFORE_AFTER_DATA
    : BEFORE_AFTER_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section id="antes-depois" className="relative py-20 bg-[#05070D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>TRANSFORMAÇÕES REAIS & NATURAIS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Resultados{' '}
            <span className="text-gradient-gold">Antes e Depois</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Veja transformações reais realizadas por nossas biomédicas especialistas em pacientes de diversas unidades da Huff Life pelo Brasil.
          </p>
        </div>

        {/* Featured Interactive Comparison Slider */}
        <div className="mb-14">
          <BeforeAfterSlider />
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 shadow-md shadow-gold-500/20'
                  : 'bg-obsidian-850 text-slate-300 hover:text-white border border-gold-500/15 hover:border-gold-500/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-obsidian-900/90 glass-panel-hover rounded-3xl p-4 border border-gold-500/20 group flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Image container with zoom overlay */}
                <div
                  onClick={() => setZoomedItem(item)}
                  className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-obsidian-950 cursor-pointer mb-3 border border-gold-500/10 group-hover:border-gold-500/30 transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-2.5 rounded-xl bg-obsidian-950/90 text-gold-300 border border-gold-400/40 shadow-lg flex items-center gap-1.5 text-xs font-bold">
                      <ZoomIn className="w-4 h-4" />
                      <span>Ampliar</span>
                    </div>
                  </div>

                  {/* Location Badge */}
                  {item.location && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-obsidian-950/90 border border-gold-500/30 text-gold-300 text-[10px] font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gold-400" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </div>

                <h3 className="text-base font-serif font-bold text-slate-100 group-hover:text-gold-200 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gold-500/10 flex items-center justify-between">
                <span className="text-[11px] font-medium text-champagne-300 truncate max-w-[170px]">
                  {item.procedure}
                </span>
                <a
                  href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Vi+o+resultado+de+${encodeURIComponent(
                    item.title
                  )}+no+site+e+quero+fazer+tamb%C3%A9m!` }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-gold-400 hover:text-gold-200 flex items-center gap-1 shrink-0"
                >
                  <span>Também Quero!</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Global CTA */}
        <div className="mt-12 text-center">
          <a
            href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o+gratuita+para+ver+qual+procedimento+%C3%A9+ideal+para+mim.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-xs shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>Fazer Uma Avaliação Grátis Agora</span>
          </a>
        </div>

      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomedItem(null)}
              className="fixed inset-0 bg-black/85"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-2xl w-full bg-obsidian-950 rounded-3xl p-5 border border-gold-500/40 shadow-2xl z-10"
            >
              <button
                onClick={() => setZoomedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-obsidian-850 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-obsidian-900 mb-3 border border-gold-500/20">
                <img
                  src={zoomedItem.image}
                  alt={zoomedItem.title}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-lg font-serif font-bold text-slate-100">{zoomedItem.title}</h3>
              <p className="text-xs text-champagne-300 mt-1">{zoomedItem.description}</p>
              
              <div className="mt-4 pt-3 border-t border-gold-500/10 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  <span>Procedimento: </span>
                  <strong className="text-slate-200">{zoomedItem.procedure}</strong>
                </div>
                <a
                  href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+fazer+um+procedimento+igual+ao+de+${encodeURIComponent(zoomedItem.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-4 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 text-xs font-bold flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>Quero Esse Resultado</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
