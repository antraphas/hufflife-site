import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, CheckCircle2, Clock, ShieldCheck, Heart, MessageCircle, Star, Award, MapPin, ChevronRight } from 'lucide-react';
import { Procedure } from '../../types';
import { BEFORE_AFTER_DATA, MAIN_WHATSAPP_PHONE, MAIN_WHATSAPP_FORMATTED, UNITS_DATA } from '../../data/hufflifeData';

interface ServicePageProps {
  service: Procedure;
  onBack: () => void;
  onSelectUnit?: (unitId: string) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ service, onBack, onSelectUnit }) => {
  // Scroll to top when landing on service page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [service.id]);

  // Find related before & after cases
  const relatedCases = BEFORE_AFTER_DATA.filter((item) => {
    if (service.id.includes('botox') || service.id.includes('toxina')) {
      return item.procedure.toLowerCase().includes('botox') || item.category === 'labial';
    }
    if (service.id.includes('labial') || service.id.includes('preenchimento')) {
      return item.category === 'labial' || item.category === 'bigode-chines';
    }
    if (service.id.includes('harmonizacao') || service.id.includes('mento')) {
      return item.category === 'mento' || item.category === 'mandibula';
    }
    return true;
  }).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#06080E] text-slate-100 pb-24">
      
      {/* Top Breadcrumb Header Bar */}
      <div className="bg-[#090D18] border-b border-gold-500/15 py-3 px-4 sm:px-8 sticky top-[57px] z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-gold-300 hover:text-white transition-colors bg-obsidian-850 hover:bg-gold-500/20 px-3 py-1.5 rounded-xl border border-gold-500/25"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o Início</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span>Início</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Serviços</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gold-300 font-semibold">{service.title}</span>
          </div>

          <a
            href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Estou+na+p%C3%A1gina+do+procedimento:+${encodeURIComponent(
              service.title
            )}+e+gostaria+de+agendar+minha+avalia%C3%A7%C3%A3o+gratuita.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
            <span>Agendar Avaliação Grátis</span>
          </a>
        </div>
      </div>

      {/* Main Service Hero Section */}
      <section className="relative py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left: Headline, Pricing & Copy */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-bold border border-gold-500/30 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>{service.badge || 'Procedimento Exclusivo'}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  Menor Preço do Brasil 🇧🇷
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100 leading-tight">
                  {service.title}
                </h1>
                <p className="text-base sm:text-lg text-champagne-300 mt-2 font-medium">
                  {service.subtitle}
                </p>
              </div>

              {/* Price Display Card */}
              <div className="p-5 rounded-3xl bg-obsidian-900 border border-gold-500/30 max-w-lg space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    {service.originalPrice && (
                      <span className="text-xs text-slate-400 line-through block">
                        De {service.originalPrice}
                      </span>
                    )}
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-gold-400 font-bold">Por apenas</span>
                      <span className="text-3xl sm:text-4xl font-serif font-extrabold text-gradient-gold">
                        {service.price}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-400 font-bold block">
                      {service.installments || 'em até 12x no cartão'}
                    </span>
                    <span className="text-[11px] text-slate-400">Avaliação Gratuita</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gold-500/10 flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Inclui consulta de retorno e conferência em até 15 dias</span>
                </div>
              </div>

              {/* Quick Clinical Info Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-obsidian-850 border border-gold-500/15 text-xs max-w-xl">
                <div>
                  <span className="text-slate-400 block text-[11px] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gold-400" /> Duração:
                  </span>
                  <strong className="text-slate-200">{service.duration}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> Conforto:
                  </span>
                  <strong className="text-slate-200">{service.anesthesia}</strong>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-slate-400 block text-[11px] flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-gold-400" /> Resultados:
                  </span>
                  <strong className="text-emerald-400">{service.resultsTimeline}</strong>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <a
                  href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Quero+agendar+o+procedimento:+${encodeURIComponent(
                    service.title
                  )}+por+${encodeURIComponent(service.price)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5 fill-slate-950" />
                  <span>Quero Agendar Minha Sessão</span>
                </a>

                <button
                  onClick={onBack}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-obsidian-850 hover:bg-gold-500/15 text-slate-200 text-xs font-semibold border border-gold-500/25 transition-all"
                >
                  Ver Outros Procedimentos
                </button>
              </div>

            </div>

            {/* Right: Service Showcase Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl p-2 bg-obsidian-900 border border-gold-500/30 shadow-2xl overflow-hidden group">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[1/1] bg-obsidian-950">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/proc-preenchimento-labial-facial.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Overlay Guarantee Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-obsidian-950/90 border border-gold-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gold-400 text-slate-950 flex items-center justify-center font-bold">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-100">Garantia Huff Life</div>
                        <div className="text-[11px] text-champagne-300">Biomédicas Habilitadas • 100% ANVISA</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* In-depth Details & Indications */}
      <section className="py-14 bg-[#080C16] border-y border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Description & Indications */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-100 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-400" />
                  <span>Sobre o Tratamento</span>
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-gold-300 uppercase tracking-wider mb-3">
                  Para quem é especialmente indicado:
                </h4>
                <div className="space-y-2">
                  {service.indications.map((ind, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-obsidian-900 border border-gold-500/10 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Benefits & Differentials */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-100 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold-400" />
                  <span>Benefícios Principais</span>
                </h3>
                <div className="space-y-2.5">
                  {service.benefits.map((ben, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-obsidian-900 border border-gold-500/15 text-xs text-slate-200">
                      <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{ben}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-gold-500/15 via-gold-500/5 to-transparent border border-gold-500/30 text-xs space-y-2">
                <span className="font-bold text-gold-200 block text-sm">✨ Por que fazer na Huff Life?</span>
                <p className="text-slate-300 leading-relaxed">
                  Trabalhamos exclusivamente com insumos de marcas consagradas no mercado mundial, com registro ativo na ANVISA e rastreabilidade total de lote. Nossos profissionais realizam um mapeamento facial anatômico prévio para assegurar harmonia e naturalidade.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Real Before & After Cases for this Service */}
      {relatedCases.length > 0 && (
        <section className="py-16 bg-[#06080E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                Resultados Reais
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
                Transformações com {service.title}
              </h3>
              <p className="text-xs text-slate-400">
                Fotos de pacientes atendidos em nossas 20 clínicas pelo Brasil.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCases.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-3xl bg-obsidian-900 border border-gold-500/20 flex flex-col justify-between"
                >
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-obsidian-950 mb-3 border border-gold-500/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-slate-100 font-serif">{item.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clinic Locations Callout & Booking */}
      <section className="py-12 bg-obsidian-950 border-t border-gold-500/15">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>Disponível em 20 Clínicas Próprias no Brasil</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            Pronta Para Realçar Sua Beleza?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Agende uma avaliação gratuita com nossas biomédicas em qualquer uma de nossas unidades no RS, PR, SC, SP ou RJ.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+o+procedimento:+${encodeURIComponent(
                service.title
              )}+por+${encodeURIComponent(service.price)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-400 via-champagne-300 to-gold-500 text-slate-950 font-bold text-sm shadow-xl shadow-gold-500/25 hover:shadow-gold-500/40 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950" />
              <span>Agendar Avaliação Gratuita no WhatsApp</span>
            </a>

            <button
              onClick={onBack}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-obsidian-850 hover:bg-gold-500/15 text-slate-300 hover:text-white text-xs font-semibold border border-gold-500/25 transition-all"
            >
              ← Voltar para a Página Inicial
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
