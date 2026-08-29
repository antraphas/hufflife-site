import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight, RotateCcw, MessageCircle, Gift, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MAIN_WHATSAPP_PHONE } from '../../data/hufflifeData';

export const ProtocolQuiz: React.FC = () => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<string>('');
  const [area, setArea] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');

  const goals = [
    { id: 'rejuvenescimento', label: 'Suavizar Rugas & Linhas', desc: 'Testa, pés de galinha, linhas de expressão', icon: '💉' },
    { id: 'volume', label: 'Lábios Volumosos & Contorno', desc: 'Preenchimento labial 1ml, mento ou mandíbula', icon: '💋' },
    { id: 'flacidez', label: 'Firmeza & Efeito Lifting', desc: 'Ultr@former 3 e Bioestimuladores de colágeno', icon: '⚡' },
    { id: 'gordura', label: 'Emagrecimento & Gordura Localizada', desc: 'Criolipólise Plus e Enzimas lipolíticas', icon: '❄️' },
  ];

  const areas = [
    { id: 'terco-superior', label: 'Testa e Olhos (Terço Superior)', desc: 'Toxina botulínica e abertura do olhar' },
    { id: 'terco-inferior', label: 'Boca, Queixo e Mandíbula', desc: 'Harmonização de perfil e preenchimentos' },
    { id: 'pescoco-papada', label: 'Pescoço e Papada', desc: 'Ultrassom focalizado e enzimas redutoras' },
    { id: 'corpo', label: 'Abdômen, Flancos e Braços', desc: 'Criolipólise e remodelação corporal' },
  ];

  const timelines = [
    { id: 'urgente', label: 'Glow Imediato', desc: 'Tenho um evento ou ocasião especial em breve' },
    { id: 'preventivo', label: 'Manutenção & Banco de Colágeno', desc: 'Prevenção inteligente e durabilidade a longo prazo' },
    { id: 'completo', label: 'Transformação Total', desc: 'Quero um protocolo completo de harmonização' },
  ];

  const handleFinish = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#DCB86E', '#E06B84', '#C59A47', '#FAF7EE'],
    });
    setStep(4);
  };

  const resetQuiz = () => {
    setStep(1);
    setGoal('');
    setArea('');
    setTimeline('');
  };

  // Compute recommendation
  const getRecommendation = () => {
    if (goal === 'rejuvenescimento') {
      return {
        title: 'Protocolo Juventude Plena: Toxina Botulínica 3 Regiões',
        subtitle: 'Com Retoque Incluso após 15 dias',
        price: 'R$ 549,90',
        estimateSavings: 'Economia de R$ 340',
        treatments: ['Botox 3 Regiões (Testa, Glabela, Olhos)', 'Avaliação Anatômica Personalizada', 'Retoque de 15 dias Garantido'],
      };
    } else if (goal === 'volume') {
      return {
        title: 'Protocolo Escultura & Glow: Preenchimento com Ácido Hialurônico',
        subtitle: '1ml de alta biocompatibilidade com naturalidade',
        price: 'R$ 499,90',
        estimateSavings: 'Economia de R$ 290',
        treatments: ['1ml de Ácido Hialurônico Premium', 'Anestesia Tópica Confortável', 'Design de Contorno Personalizado'],
      };
    } else if (goal === 'flacidez') {
      return {
        title: 'Protocolo Lifting Biológico: Ultr@former 3 + Bioestimulador',
        subtitle: 'Colágeno profundo e sustentação tecidual',
        price: 'R$ 1.559,90',
        estimateSavings: 'Economia de R$ 840',
        treatments: ['Ultr@former 3 até 250 disparos', 'Bioestimulador de Longa Duração', 'Efeito duradouro por até 24 meses'],
      };
    } else {
      return {
        title: 'Protocolo Silhueta & Contorno: Criolipólise Plus + Enzimas',
        subtitle: 'Redução de até 30% da gordura localizada',
        price: 'R$ 399,90',
        estimateSavings: 'Economia de R$ 290',
        treatments: ['Criolipólise com Manta Certificada', 'Sessão de Enzimas Lipolíticas', 'Acompanhamento de Medidas'],
      };
    }
  };

  const rec = getRecommendation();

  return (
    <section id="quiz-protocolo" className="relative py-24 bg-[#080B14] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gold-500/10 rounded-full filter blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-gold-500/30 text-gold-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>DIAGNÓSTICO INTERATIVO INTELIGENTE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-100">
            Descubra Seu Protocolo Ideal{' '}
            <span className="text-gradient-gold block mt-1">Em Menos de 1 Minuto</span>
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Responda 3 perguntas rápidas e receba uma indicação personalizada para o seu objetivo com orçamento estimado e 10% OFF na primeira sessão.
          </p>

          {/* Step Progress Bar */}
          {step <= 3 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    s === step ? 'w-12 bg-gradient-to-r from-gold-400 to-gold-500' : s < step ? 'w-6 bg-gold-600' : 'w-6 bg-slate-800'
                  }`}
                />
              ))}
              <span className="text-xs text-gold-300 font-mono ml-2">Passo {step} de 3</span>
            </div>
          )}
        </div>

        {/* Quiz Window */}
        <div className="rounded-3xl p-6 sm:p-10 glass-panel border border-gold-500/30 shadow-2xl bg-obsidian-950/80">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Goal */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-serif font-bold text-slate-100 text-center">
                  1. Qual é o seu principal objetivo estético no momento?
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {goals.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        setGoal(g.id);
                        setStep(2);
                      }}
                      className={`p-5 rounded-2xl text-left transition-all border flex items-start gap-4 ${
                        goal === g.id
                          ? 'bg-gold-500/20 border-gold-400 shadow-lg shadow-gold-500/10'
                          : 'bg-obsidian-900 hover:bg-obsidian-850 border-gold-500/15 hover:border-gold-500/40'
                      }`}
                    >
                      <span className="text-3xl">{g.icon}</span>
                      <div>
                        <div className="font-bold text-slate-100 text-sm">{g.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{g.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: Area */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-serif font-bold text-slate-100 text-center">
                  2. Qual região você deseja priorizar no tratamento?
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {areas.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        setArea(a.id);
                        setStep(3);
                      }}
                      className={`p-5 rounded-2xl text-left transition-all border ${
                        area === a.id
                          ? 'bg-gold-500/20 border-gold-400 shadow-lg shadow-gold-500/10'
                          : 'bg-obsidian-900 hover:bg-obsidian-850 border-gold-500/15 hover:border-gold-500/40'
                      }`}
                    >
                      <div className="font-bold text-slate-100 text-sm">{a.label}</div>
                      <div className="text-xs text-slate-400 mt-1">{a.desc}</div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-slate-400 hover:text-slate-200"
                  >
                    ← Voltar
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Timeline */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-serif font-bold text-slate-100 text-center">
                  3. Como você planeja os seus resultados?
                </h3>

                <div className="space-y-3">
                  {timelines.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTimeline(t.id);
                        handleFinish();
                      }}
                      className={`w-full p-5 rounded-2xl text-left transition-all border flex items-center justify-between ${
                        timeline === t.id
                          ? 'bg-gold-500/20 border-gold-400 shadow-lg shadow-gold-500/10'
                          : 'bg-obsidian-900 hover:bg-obsidian-850 border-gold-500/15 hover:border-gold-500/40'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-100 text-sm">{t.label}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{t.desc}</div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gold-400 shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="text-xs text-slate-400 hover:text-slate-200"
                  >
                    ← Voltar
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Result Screen */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 text-center"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Protocolo Personalizado Gerado com Sucesso!</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
                    {rec.title}
                  </h3>
                  <p className="text-sm text-champagne-300 mt-1">{rec.subtitle}</p>
                </div>

                {/* Recommendation box */}
                <div className="p-6 rounded-2xl bg-obsidian-900 border border-gold-500/30 text-left max-w-lg mx-auto space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gold-500/15">
                    <div>
                      <span className="text-xs text-slate-400 block">Investimento Estimado</span>
                      <span className="text-2xl font-serif font-bold text-gradient-gold">{rec.price}</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-500/30">
                      {rec.estimateSavings}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gold-300 uppercase tracking-wider block">O que está incluso:</span>
                    {rec.treatments.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* 10% coupon callout */}
                  <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-between text-xs text-gold-200">
                    <div className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-gold-400" />
                      <span>Cupom <strong>HUFF10</strong> aplicado</span>
                    </div>
                    <span className="font-bold">+10% OFF</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <a
                    href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Fiz+o+simulador+no+site+e+meu+resultado+foi:+${encodeURIComponent(
                      rec.title
                    )}+com+o+cupom+HUFF10.+Gostaria+de+agendar+minha+avalia%C3%A7%C3%A3o+gratuita!` }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm shadow-xl shadow-gold-500/25 hover:shadow-gold-500/40 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5 fill-slate-950" />
                    <span>Agendar Meu Protocolo no WhatsApp</span>
                  </a>

                  <button
                    onClick={resetQuiz}
                    className="p-3 rounded-xl glass-panel text-slate-400 hover:text-white flex items-center justify-center gap-1.5 text-xs font-semibold"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Refazer Quiz</span>
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
