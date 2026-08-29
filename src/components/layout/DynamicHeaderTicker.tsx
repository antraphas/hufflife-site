import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Flame, Sparkles, MapPin, ChevronRight, Tag } from 'lucide-react';
import { MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';

export type TickerMode = 'principal' | 'promocao' | 'servicos' | 'localidades';

interface DynamicHeaderTickerProps {
  onOpenPromo?: () => void;
  onOpenServices?: () => void;
  onOpenUnits?: () => void;
}

export const DynamicHeaderTicker: React.FC<DynamicHeaderTickerProps> = ({
  onOpenPromo,
  onOpenServices,
  onOpenUnits,
}) => {
  const [currentMode, setCurrentMode] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      id: 'principal',
      badge: '+50.000 Pacientes',
      badgeIcon: Award,
      badgeColor: 'bg-gold-500/20 text-gold-300 border-gold-500/30',
      title: '🏆 O Menor Preço do Brasil',
      subtitle: 'Toxina Botulínica com Retoque de 15 Dias Incluso Sem Custos Extras!',
      ctaText: 'Agendar Avaliação Grátis →',
      ctaAction: () => {
        window.open(
          `https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+minha+avalia%C3%A7%C3%A3o+gratuita+na+Huff+Life.`,
          '_blank'
        );
      },
    },
    {
      id: 'promocao',
      badge: 'Promoção do Mês • 10% OFF',
      badgeIcon: Flame,
      badgeColor: 'bg-roseGold-500/20 text-roseGold-300 border-roseGold-500/40 animate-pulse',
      title: '✨ Combo Cuidado Especial 4 em 1',
      subtitle: 'Por apenas R$ 998,00 em até 12x | Cupom Exclusivo HUFF10 na 1ª compra',
      ctaText: 'Ver Super Promoção →',
      ctaAction: () => {
        if (onOpenPromo) onOpenPromo();
        else {
          const el = document.getElementById('promo-especial');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      },
    },
    {
      id: 'servicos',
      badge: 'Catálogo Completo de Serviços',
      badgeIcon: Sparkles,
      badgeColor: 'bg-champagne-500/20 text-champagne-300 border-champagne-500/30',
      title: '💉 Harmonização, Ultr@former III & Bioestimuladores',
      subtitle: 'Protocolos faciais e corporais com biomédicas especialistas habilitadas',
      ctaText: 'Explorar Todos os Serviços →',
      ctaAction: () => {
        if (onOpenServices) onOpenServices();
        else {
          const el = document.getElementById('procedimentos');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      },
    },
    {
      id: 'localidades',
      badge: '20 Clínicas Próprias',
      badgeIcon: MapPin,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      title: '📍 Presença Nacional em 5 Estados',
      subtitle: 'Rio Grande do Sul, Paraná, Santa Catarina, São Paulo e Rio de Janeiro',
      ctaText: 'Encontrar Unidade Mais Próxima →',
      ctaAction: () => {
        if (onOpenUnits) onOpenUnits();
        else {
          const el = document.getElementById('unidades');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      },
    },
  ];

  // Auto-rotate ticker every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentMode((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const currentSlide = slides[currentMode];
  const BadgeIcon = currentSlide.badgeIcon;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-40 bg-gradient-to-r from-[#030509] via-[#141008] to-[#030509] border-b border-gold-500/15 text-xs py-2 px-4 select-none overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Mode Indicators Dots */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentMode(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentMode ? 'w-5 bg-gold-400' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
              }`}
              aria-label={`Ver aviso ${idx + 1}`}
            />
          ))}
        </div>

        {/* Center: Dynamic Animated Slide Content */}
        <div className="flex-1 flex items-center justify-center text-center overflow-hidden min-h-[22px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex items-center justify-center gap-2.5 flex-wrap"
            >
              {/* Badge */}
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${currentSlide.badgeColor}`}
              >
                <BadgeIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{currentSlide.badge}</span>
              </span>

              {/* Main Headline & Subtitle */}
              <span className="text-slate-200 text-xs font-medium">
                <strong className="text-gold-200 mr-1">{currentSlide.title}</strong>
                <span className="hidden lg:inline text-slate-300">• {currentSlide.subtitle}</span>
              </span>

              {/* Action Link */}
              <button
                onClick={currentSlide.ctaAction}
                className="text-gold-300 hover:text-white underline font-semibold transition-colors text-xs inline-flex items-center gap-0.5 ml-1"
              >
                <span>{currentSlide.ctaText}</span>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Quick Switch Arrows */}
        <div className="hidden sm:flex items-center gap-1 shrink-0">
          <span className="text-[10px] text-slate-400 font-mono">
            {currentMode + 1}/{slides.length}
          </span>
        </div>

      </div>
    </div>
  );
};
