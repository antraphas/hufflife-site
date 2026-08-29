import React, { useState, useEffect } from 'react';
import { Sparkles, Timer, Copy, Check, ArrowRight, MessageCircle, Gift, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';

export const PromoSpecialBanner: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 19,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('HUFF10');
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.75 },
      colors: ['#DCB86E', '#C59A47', '#E06B84', '#FFFFFF'],
    });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="promo-especial" className="relative py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Promo Card */}
        <div className="relative rounded-3xl p-1 bg-gradient-to-r from-gold-400 via-roseGold-500 to-gold-500 shadow-xl">
          <div className="rounded-[23px] bg-[#090D17] p-6 sm:p-9 lg:p-10 overflow-hidden relative">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left text column */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                
                {/* Pill & Countdown */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-roseGold-500/20 text-roseGold-300 border border-roseGold-500/30 text-xs font-bold uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5 text-roseGold-400" />
                    #PROMOÇÃO DO MÊS
                  </span>

                  {/* Countdown pill */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-900 border border-gold-500/30 text-gold-300 text-xs font-mono">
                    <Timer className="w-3.5 h-3.5 text-gold-400" />
                    <span>Expira em:</span>
                    <span className="font-bold text-white">
                      {String(timeLeft.hours).padStart(2, '0')}h :{' '}
                      {String(timeLeft.minutes).padStart(2, '0')}m :{' '}
                      {String(timeLeft.seconds).padStart(2, '0')}s
                    </span>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100 leading-tight">
                    Combo Cuidado Especial <span className="text-gradient-gold">4 em 1</span>
                  </h2>
                  <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    O protocolo dos sonhos para revitalização, luminosidade e firmeza profunda. Reúne 4 etapas de embelezamento simultâneas para quem quer resultados rápidos e duradouros.
                  </p>
                </div>

                {/* Price Display */}
                <div className="flex items-center justify-center lg:justify-start gap-4 p-3.5 rounded-2xl bg-obsidian-850 border border-gold-500/20 max-w-md mx-auto lg:mx-0">
                  <div>
                    <span className="text-[11px] text-slate-400 line-through block">De R$ 1.650,00</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs text-gold-400 font-bold">Por apenas</span>
                      <span className="text-2xl sm:text-3xl font-serif font-extrabold text-gradient-gold">
                        R$ 998,00
                      </span>
                    </div>
                  </div>
                  <div className="w-px h-9 bg-gold-500/20" />
                  <div className="text-xs text-slate-300 font-medium">
                    <span className="text-emerald-400 font-bold block">Economize R$ 652</span>
                    <span>em até 12x no cartão</span>
                  </div>
                </div>

                {/* Interactive Coupon Box */}
                <div className="p-3.5 rounded-2xl bg-obsidian-800 border border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-lg mx-auto lg:mx-0">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center shrink-0 border border-gold-500/20">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                        <span>10% OFF Na Sua Primeira Compra</span>
                        <Sparkles className="w-3 h-3 text-gold-400" />
                      </div>
                      <div className="text-[11px] text-slate-400">Clique para copiar o cupom exclusivo</div>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyCoupon}
                    className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 text-gold-200 border border-gold-500/40 text-xs font-bold font-mono tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">COPIADO!</span>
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
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                  <a
                    href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Quero+aproveitar+a+promo%C3%A7%C3%A3o+do+Combo+Cuidado+Especial+4+em+1+por+R$+998,00+com+o+cupom+HUFF10.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-xs shadow-lg shadow-gold-500/20 hover:shadow-gold-500/35 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>Quero Garantir Meu Combo Especial!</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>

              {/* Right image column */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden bg-obsidian-900 p-2 border border-gold-500/30 shadow-xl">
                  <div className="rounded-xl overflow-hidden aspect-square sm:aspect-[4/3] lg:aspect-square bg-obsidian-950">
                    <img
                      src="/assets/combo-cuidado-especial.png"
                      alt="Combo Cuidado Especial 4 em 1 Huff Life"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                  
                  {/* Floating Price Tag */}
                  <div className="absolute top-3.5 right-3.5 bg-roseGold-500 text-white font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md border border-roseGold-400/40">
                    4 em 1 por R$ 998,00
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
