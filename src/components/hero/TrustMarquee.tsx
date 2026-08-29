import React from 'react';
import { Sparkles, Award, ShieldCheck, Heart, Zap, CheckCircle2 } from 'lucide-react';

export const TrustMarquee: React.FC = () => {
  const items = [
    { icon: Sparkles, text: 'Harmonização Facial de Alta Qualidade' },
    { icon: Award, text: 'Mais de 50.000 Pacientes Atendidos' },
    { icon: ShieldCheck, text: 'Toxina Botulínica com Retoque Incluso (R$ 549,90)' },
    { icon: Zap, text: 'Ultr@former III Original Padrão Ouro (R$ 599,90)' },
    { icon: CheckCircle2, text: 'Preenchimento 1ml por R$ 499,90' },
    { icon: Heart, text: '20 Clínicas pelo Brasil: RS, PR, SC, SP e RJ' },
    { icon: ShieldCheck, text: 'Equipamentos e Produtos 100% Regulamentados pela ANVISA' },
    { icon: Sparkles, text: 'Bioestimuladores de Longa Duração (2 Anos ou +)' },
  ];

  return (
    <div className="relative py-4.5 bg-[#05070D] border-y border-gold-500/15 overflow-hidden">
      {/* Left and Right Fade Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#05070D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#05070D] to-transparent z-10 pointer-events-none" />

      <div className="flex select-none gpu-accelerate">
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-8 animate-marquee whitespace-nowrap will-change-transform">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                <span className="p-1.5 rounded-lg bg-gold-500/10 text-gold-400 border border-gold-500/20">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="tracking-wide">{item.text}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/40 ml-4" />
              </div>
            );
          })}
        </div>

        {/* Track 2 duplicate for smooth infinite loop */}
        <div className="flex shrink-0 items-center gap-8 animate-marquee whitespace-nowrap will-change-transform" aria-hidden="true">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={`dup-${idx}`} className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                <span className="p-1.5 rounded-lg bg-gold-500/10 text-gold-400 border border-gold-500/20">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="tracking-wide">{item.text}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/40 ml-4" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
