import React from 'react';
import { ShieldCheck, Award, Tag, Sparkles, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const WhyHuffLife: React.FC = () => {
  const pillars = [
    {
      icon: Tag,
      title: 'O Menor Preço do Brasil',
      desc: 'Nossa estrutura de 20 clínicas próprias nos permite comprar insumos diretamente dos maiores laboratórios com alto volume e repassar o menor preço com facilidade em até 12x.',
      badge: 'Garantia de Preço',
    },
    {
      icon: Award,
      title: 'Biomédicas Especialistas',
      desc: 'Corpo clínico altamente capacitado em harmonização facial, bioestimuladores e injetáveis avançados, garantindo técnicas seguras e resultados naturais.',
      badge: 'Corpo Clínico',
    },
    {
      icon: ShieldCheck,
      title: 'Retoque Incluso no Botox',
      desc: 'Aqui na Huff Life a Toxina Botulínica já inclui a consulta de retorno de 15 dias para conferência e retoque sem custos extras, além de sem limite de UI.',
      badge: 'Retoque 15 Dias',
    },
    {
      icon: Sparkles,
      title: 'Tecnologia Original ANVISA',
      desc: 'Ultr@former III original de alta precisão e ácidos hialurônicos certificados de primeira linha. Segurança absoluta em todos os procedimentos realizados.',
      badge: 'Segurança Total',
    },
  ];

  return (
    <section className="relative py-20 bg-[#060910] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-300 text-xs font-semibold">
            <HeartHandshake className="w-3.5 h-3.5 text-gold-400" />
            <span>DIFERENCIAIS EXCLUSIVOS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Por Que a Huff Life É a Escolha de{' '}
            <span className="text-gradient-gold block mt-1">+50.000 Pacientes?</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Unimos o que há de mais moderno em medicina estética e harmonização facial com um atendimento humanizado e acessível para todas as pessoas.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5.5 rounded-3xl bg-obsidian-900/90 glass-panel-hover border border-gold-500/20 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-gold-500/15 text-gold-300 flex items-center justify-center border border-gold-500/30 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-champagne-300 px-2 py-0.5 rounded-full bg-obsidian-950 border border-gold-500/20">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-slate-100 group-hover:text-gold-200 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-gold-500/10 flex items-center gap-1 text-[11px] font-semibold text-gold-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Padrão Huff Life</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
