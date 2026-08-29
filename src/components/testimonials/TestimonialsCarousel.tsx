import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle, Heart } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/hufflifeData';

export const TestimonialsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="depoimentos" className="relative py-20 bg-[#070A13] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
            <Heart className="w-3.5 h-3.5 text-roseGold-400 fill-roseGold-400" />
            <span>AVALIAÇÕES 5 ESTRELAS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Feedbacks{' '}
            <span className="text-gradient-gold">Que Amamos! ✨</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Mais de 50.000 histórias de autoestima renovada. Veja o que nossas pacientes reais dizem sobre o carinho e a qualidade de nossa equipe biomédica.
          </p>
        </div>

        {/* Featured Testimonial Spotlight */}
        <div className="relative max-w-4xl mx-auto mb-10">
          <div className="rounded-3xl p-6 sm:p-10 bg-obsidian-900 border border-gold-500/30 shadow-2xl relative overflow-hidden">
            <Quote className="w-16 h-16 text-gold-500/10 absolute right-6 top-6 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10 text-center sm:text-left">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-gold-400 to-roseGold-400 shadow-md">
                  <img
                    src={TESTIMONIALS_DATA[currentIndex].image}
                    alt={TESTIMONIALS_DATA[currentIndex].name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full bg-obsidian-950"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/depoimento-victoria-cabeda.png';
                    }}
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-full text-white shadow-sm">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-2.5 flex-1">
                {/* Stars */}
                <div className="flex items-center justify-center sm:justify-start gap-1 text-gold-400">
                  {[...Array(TESTIMONIALS_DATA[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-base sm:text-lg text-slate-200 italic font-serif leading-relaxed">
                  "{TESTIMONIALS_DATA[currentIndex].quote}"
                </p>

                {/* Name & Details */}
                <div className="pt-1">
                  <h4 className="text-base font-bold text-slate-100 font-serif">
                    {TESTIMONIALS_DATA[currentIndex].name}
                  </h4>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-champagne-300">
                    <span>{TESTIMONIALS_DATA[currentIndex].location}</span>
                    <span>•</span>
                    <span className="text-gold-400 font-semibold">{TESTIMONIALS_DATA[currentIndex].treatment}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-5 px-3">
            <div className="flex items-center gap-1.5">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    idx === currentIndex ? 'w-7 bg-gold-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Ver depoimento ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="p-2.5 rounded-full bg-obsidian-850 hover:bg-gold-500/20 text-slate-300 hover:text-white border border-gold-500/20 transition-all"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="p-2.5 rounded-full bg-obsidian-850 hover:bg-gold-500/20 text-slate-300 hover:text-white border border-gold-500/20 transition-all"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Small Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
          {TESTIMONIALS_DATA.slice(0, 6).map((t) => (
            <div
              key={t.id}
              className="p-4.5 rounded-2xl bg-obsidian-900 border border-gold-500/15 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400">{t.location}</span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-3 italic">"{t.quote}"</p>
              </div>

              <div className="flex items-center gap-2.5 pt-3 mt-3 border-t border-gold-500/10">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 rounded-full object-cover border border-gold-500/30"
                  onError={(e) => { e.currentTarget.src = '/assets/depoimento-victoria-cabeda.png'; }}
                />
                <div>
                  <div className="text-xs font-bold text-slate-100">{t.name}</div>
                  <div className="text-[10px] text-gold-400">{t.treatment}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
