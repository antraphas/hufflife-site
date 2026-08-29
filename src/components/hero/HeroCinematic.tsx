import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Award,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  MapPin,
  Flame,
  Clock,
  Gift,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';
import { Procedure } from '../../types';

interface HeroCinematicProps {
  onOpenQuiz?: () => void;
  onOpenServices?: () => void;
  onOpenUnits?: () => void;
  onSelectService?: (service: Procedure) => void;
}

export const HeroCinematic: React.FC<HeroCinematicProps> = ({
  onOpenQuiz,
  onOpenServices,
  onOpenUnits,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_DURATION = 6500; // 6.5s per slide

  const heroTabs = [
    { id: 'principal', label: 'Harmonização & Menor Preço', icon: Award },
    { id: 'promocao', label: 'Promoção Combo 4 em 1', icon: Flame, badge: '10% OFF' },
    { id: 'servicos', label: 'Serviços & Tecnologias', icon: Sparkles },
    { id: 'localidades', label: '20 Clínicas no Brasil', icon: MapPin },
  ];

  // Auto-play slides with pause on hover
  useEffect(() => {
    if (isPaused) return;

    autoPlayTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroTabs.length);
    }, SLIDE_DURATION);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isPaused, heroTabs.length]);

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('HUFF10');
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#DCB86E', '#C59A47', '#E06B84', '#FFFFFF'],
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroTabs.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroTabs.length - 1 : prev - 1));
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[85vh] flex flex-col justify-between pt-6 pb-12 overflow-hidden bg-[#06080E]"
    >
      {/* Lightweight GPU-accelerated Ambient Background Gradient */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[550px] pointer-events-none -z-10 opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(197, 154, 71, 0.2) 0%, rgba(224, 107, 132, 0.08) 45%, transparent 70%)',
        }}
      />

      {/* Main Animated Slide Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex items-center">
        <AnimatePresence mode="wait">
          
          {/* ========================================================================= */}
          {/* SLIDE 1: HERO PRINCIPAL (Original: Harmonização Facial & Menor Preço)     */}
          {/* ========================================================================= */}
          {currentSlide === 0 && (
            <motion.div
              key="slide-principal"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full py-4"
            >
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>CLÍNICA DE ESTÉTICA & EMAGRECIMENTO</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  <span className="text-champagne-300">20 Unidades no Brasil</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-100 leading-[1.12]">
                  💉 Harmonização facial{' '}
                  <span className="text-gradient-gold italic font-normal">de alta qualidade</span>{' '}
                  pelo{' '}
                  <span className="underline decoration-gold-400/40 decoration-wavy decoration-2">
                    menor preço do Brasil
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  Você pode, você merece e aqui na clínica Huff Life você consegue! Procedimentos seguros,
                  equipamentos padrão ouro como Ultr@former 3 e biomédicas especialistas dedicadas a realçar sua
                  melhor versão.
                </p>

                {/* Assurance Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 max-w-xl mx-auto lg:mx-0 text-left">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-semibold text-slate-200">Retoque Incluso no Botox</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <Award className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="text-xs font-semibold text-slate-200">+50.000 Atendimentos</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex items-center gap-2 p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <ShieldCheck className="w-4 h-4 text-champagne-400 shrink-0" />
                    <span className="text-xs font-semibold text-slate-200">100% Anvisa</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">
                  <a
                    href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+minha+avalia%C3%A7%C3%A3o+gratuita+com+o+menor+pre%C3%A7o+do+Brasil.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>Agendar Avaliação Grátis</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  {onOpenQuiz && (
                    <button
                      onClick={onOpenQuiz}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-obsidian-850 hover:bg-gold-500/10 text-gold-200 hover:text-white border border-gold-500/25 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-gold-400" />
                      <span>Simulador de Protocolo</span>
                    </button>
                  )}
                </div>

                {/* Mini Pricing Footer */}
                <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 border-t border-gold-500/10">
                  <div>
                    <span className="font-bold text-slate-100 block text-base font-serif">R$ 499,90</span>
                    <span>Preenchimento 1ml</span>
                  </div>
                  <div className="w-px h-7 bg-gold-500/20" />
                  <div>
                    <span className="font-bold text-slate-100 block text-base font-serif">R$ 549,90</span>
                    <span>Botox 3 Regiões</span>
                  </div>
                  <div className="w-px h-7 bg-gold-500/20" />
                  <div>
                    <span className="font-bold text-slate-100 block text-base font-serif">R$ 599,90</span>
                    <span>Ultr@former III</span>
                  </div>
                </div>
              </div>

              {/* Right Column Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl p-2 bg-obsidian-900 border border-gold-500/25 shadow-2xl overflow-hidden group">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-obsidian-950">
                    <img
                      src="/assets/banner-01.png"
                      alt="Clínica de Estética Huff Life"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06080E] via-transparent to-black/20" />

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl bg-obsidian-950/90 border border-gold-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-champagne-300 font-semibold block">
                          Super Promoção do Mês
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-white">Combo Cuidado Especial 4 em 1</h3>
                        <p className="text-[11px] text-slate-300">Revitalização & Firmeza Completa</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-slate-400 line-through block">R$ 1.650</span>
                        <span className="text-base sm:text-lg font-bold text-gold-300">R$ 998,00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* SLIDE 2: HERO DE PROMOÇÃO (Combo 4 em 1 & Cupom HUFF10)                   */}
          {/* ========================================================================= */}
          {currentSlide === 1 && (
            <motion.div
              key="slide-promocao"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full py-4"
            >
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-roseGold-500/20 border border-roseGold-500/40 text-roseGold-300 text-xs font-bold uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5 text-roseGold-400 animate-bounce" />
                  <span>OFERTA EXCLUSIVA DO MÊS</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-roseGold-400" />
                  <span className="text-white">10% OFF NA 1ª COMPRA</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-100 leading-[1.12]">
                  ✨ Combo Cuidado Especial{' '}
                  <span className="text-gradient-gold font-normal">4 em 1</span> por apenas{' '}
                  <span className="underline decoration-roseGold-400/40 decoration-wavy decoration-2">
                    R$ 998,00
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  O protocolo dos sonhos para rejuvenescimento e firmeza profunda. Reúne 4 etapas de embelezamento
                  simultâneas com economia de R$ 652 em até 12x no cartão de crédito.
                </p>

                {/* Interactive Coupon Box */}
                <div className="p-3.5 rounded-2xl bg-obsidian-850 border border-gold-500/25 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-lg mx-auto lg:mx-0">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center shrink-0 border border-gold-500/20">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                        <span>Cupom de 10% OFF na Primeira Compra</span>
                        <Sparkles className="w-3 h-3 text-gold-400" />
                      </div>
                      <div className="text-[11px] text-slate-400">Clique ao lado para copiar seu cupom</div>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyCoupon}
                    className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 text-gold-200 border border-gold-500/40 text-xs font-bold font-mono tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">CUPOM COPIADO!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-gold-400" />
                        <span>HUFF10</span>
                      </>
                    )}
                  </button>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                  <a
                    href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Quero+aproveitar+a+promo%C3%A7%C3%A3o+do+Combo+Cuidado+Especial+4+em+1+por+R$+998,00+com+o+cupom+HUFF10.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-roseGold-500 via-gold-400 to-gold-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-roseGold-500/20 hover:shadow-roseGold-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>Garantir Meu Combo 4 em 1</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#promo-especial"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-obsidian-850 hover:bg-gold-500/10 text-gold-200 hover:text-white border border-gold-500/25 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>Ver Detalhes do Combo ↓</span>
                  </a>
                </div>
              </div>

              {/* Right Column Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl p-2 bg-obsidian-900 border border-roseGold-500/30 shadow-2xl overflow-hidden group">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-obsidian-950 flex items-center justify-center p-4">
                    <img
                      src="/assets/combo-cuidado-especial.png"
                      alt="Combo Cuidado Especial 4 em 1 Huff Life"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-roseGold-500 to-gold-500 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full shadow-lg border border-white/20">
                      4 em 1 por R$ 998,00
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* SLIDE 3: HERO DE SERVIÇOS (Catálogo, Tecnologias ANVISA & Bioestimuladores) */}
          {/* ========================================================================= */}
          {currentSlide === 2 && (
            <motion.div
              key="slide-servicos"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full py-4"
            >
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-500/20 border border-champagne-500/30 text-champagne-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>TECNOLOGIAS CONSAGRADAS & BIOMÉDICAS HABILITADAS</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-100 leading-[1.12]">
                  💎 Procedimentos avançados com{' '}
                  <span className="text-gradient-gold italic font-normal">Ultr@former III</span> &{' '}
                  <span className="underline decoration-gold-400/40 decoration-wavy decoration-2">
                    Bioestimuladores
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  Tratamentos completos para rejuvenescimento facial, contorno labial, estímulo de colágeno por até 2
                  anos e redução de gordura localizada com Criolipólise Plus e Enzimas.
                </p>

                {/* Service Grid Chips */}
                <div className="grid grid-cols-2 gap-2.5 max-w-xl mx-auto lg:mx-0 text-left">
                  <div className="p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">Toxina Botulínica (3 Regiões)</span>
                    <span className="text-xs font-bold text-gold-400 font-serif">R$ 549,90</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">Preenchimento Labial 1ml</span>
                    <span className="text-xs font-bold text-gold-400 font-serif">R$ 499,90</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">Ultr@former III Lifting</span>
                    <span className="text-xs font-bold text-gold-400 font-serif">R$ 599,90</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-obsidian-850 border border-gold-500/15 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">Bioestimulador 2 Anos+</span>
                    <span className="text-xs font-bold text-gold-400 font-serif">R$ 1.599,90</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">
                  <button
                    onClick={onOpenServices}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Ver Catálogo de Serviços Completo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#procedimentos"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-obsidian-850 hover:bg-gold-500/10 text-gold-200 hover:text-white border border-gold-500/25 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>Ver Tabela na Página</span>
                  </a>
                </div>
              </div>

              {/* Right Column Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl p-2 bg-obsidian-900 border border-gold-500/25 shadow-2xl overflow-hidden group">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-obsidian-950">
                    <img
                      src="/assets/banner-03.png"
                      alt="Serviços e Tratamentos Huff Life"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06080E] via-transparent to-black/20" />

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl bg-obsidian-950/90 border border-gold-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold block">
                          Segurança e Precisão
                        </span>
                        <h3 className="text-sm font-bold text-white">Retorno e Retoque de 15 Dias Incluso</h3>
                        <p className="text-[11px] text-slate-300">Sem limite de unidades no Botox</p>
                      </div>
                      <ShieldCheck className="w-7 h-7 text-gold-400 shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ========================================================================= */}
          {/* SLIDE 4: HERO DE LOCALIDADES (20 Clínicas Próprias no Brasil)             */}
          {/* ========================================================================= */}
          {currentSlide === 3 && (
            <motion.div
              key="slide-localidades"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full py-4"
            >
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>PRESENÇA NACIONAL COM 20 CLÍNICAS PRÓPRIAS</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-100 leading-[1.12]">
                  📍 Encontre a clínica Huff Life{' '}
                  <span className="text-gradient-gold italic font-normal">mais próxima de você</span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  Ambientes sofisticados, salas climatizadas e atendimento personalizado no Rio Grande do Sul, Paraná,
                  Santa Catarina, São Paulo e Rio de Janeiro.
                </p>

                {/* State Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl mx-auto lg:mx-0 text-left">
                  <div className="p-3 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <span className="text-xs font-bold text-slate-100 block">Rio Grande do Sul</span>
                    <span className="text-[11px] text-champagne-300">11 Unidades (POA, Canoas, NH...)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <span className="text-xs font-bold text-slate-100 block">Paraná</span>
                    <span className="text-[11px] text-champagne-300">3 Unidades (Curitiba: Batel...)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <span className="text-xs font-bold text-slate-100 block">Santa Catarina</span>
                    <span className="text-[11px] text-champagne-300">1 Unidade (Florianópolis)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <span className="text-xs font-bold text-slate-100 block">São Paulo</span>
                    <span className="text-[11px] text-champagne-300">1 Unidade (Perdizes - SP)</span>
                  </div>
                  <div className="col-span-2 sm:col-span-2 p-3 rounded-xl bg-obsidian-850 border border-gold-500/15">
                    <span className="text-xs font-bold text-slate-100 block">Rio de Janeiro</span>
                    <span className="text-[11px] text-champagne-300">2 Unidades (Barra da Tijuca & Petrópolis)</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">
                  <button
                    onClick={onOpenUnits}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Abrir MegaMenu das 20 Clínicas</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#unidades"
                    className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-obsidian-850 hover:bg-gold-500/10 text-gold-200 hover:text-white border border-gold-500/25 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>Ver Mapa de Unidades ↓</span>
                  </a>
                </div>
              </div>

              {/* Right Column Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl p-2 bg-obsidian-900 border border-gold-500/25 shadow-2xl overflow-hidden group">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-obsidian-950">
                    <img
                      src="/assets/unidade-barra-shopping-sul.png"
                      alt="Fachada Unidade Huff Life"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/unidade-canoas.png';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06080E] via-transparent to-black/20" />

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl bg-obsidian-950/90 border border-gold-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gold-300 font-semibold block">
                          Unidade Destaque
                        </span>
                        <h3 className="text-sm font-bold text-white">Barra Shopping Sul - Porto Alegre</h3>
                        <p className="text-[11px] text-slate-300">Estacionamento e conveniência total</p>
                      </div>
                      <ExternalLink className="w-5 h-5 text-gold-400" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Bottom Hero Tab Navigation & Progress Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6 pt-4 border-t border-gold-500/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Tabs */}
          <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
            {heroTabs.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = currentSlide === idx;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 justify-center sm:justify-start ${
                    isActive
                      ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 shadow-md font-bold'
                      : 'bg-obsidian-850 text-slate-400 hover:text-slate-200 border border-gold-500/15'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-slate-950 text-gold-300' : 'bg-roseGold-500 text-white'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Arrows and Slide counter */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-slate-400 font-mono">
              0{currentSlide + 1} / 0{heroTabs.length}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={prevSlide}
                className="p-2 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-300 hover:text-white border border-gold-500/20 transition-all"
                aria-label="Slide anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-xl bg-obsidian-850 hover:bg-gold-500/20 text-slate-300 hover:text-white border border-gold-500/20 transition-all"
                aria-label="Próximo slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
