import React from 'react';
import { MapPin, Phone, ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';
import { UNITS_DATA, CLINIC_CNPJ, MAIN_WHATSAPP_FORMATTED, MAIN_WHATSAPP_PHONE, MAIN_INSTAGRAM, MAIN_TIKTOK } from '../../data/hufflifeData';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenLgpd?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenLgpd }) => {
  const currentYear = new Date().getFullYear();

  const states = [
    { code: 'RS', name: 'Rio Grande do Sul' },
    { code: 'PR', name: 'Paraná' },
    { code: 'SC', name: 'Santa Catarina' },
    { code: 'SP', name: 'São Paulo' },
    { code: 'RJ', name: 'Rio de Janeiro' },
  ];

  return (
    <footer className="relative bg-[#04060A] text-slate-300 pt-16 pb-12 border-t border-gold-500/15 overflow-hidden">
      {/* Ambient background illumination */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-gold-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-gold-500/10">
          {/* Col 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo-huff-life.png"
                alt="Huff Life Clínica de Estética"
                className="h-12 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-gradient-gold block">
                  HUFF LIFE
                </span>
                <span className="text-xs uppercase tracking-widest text-champagne-400 font-medium">
                  Clínica de Estética & Emagrecimento
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Você pode, você merece e aqui na clínica Huff Life você consegue! Dedicados a realçar sua beleza natural com altíssimo padrão biomédico e o menor preço garantido do Brasil.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={MAIN_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 glass-panel rounded-xl text-slate-300 hover:text-gold-300 hover:border-gold-400/40 transition-colors flex items-center justify-center"
                aria-label="Instagram Huff Life"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href={MAIN_TIKTOK}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 glass-panel rounded-xl text-slate-300 hover:text-gold-300 hover:border-gold-400/40 transition-colors"
                aria-label="TikTok Huff Life"
              >
                <span className="font-bold text-xs">TikTok</span>
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Vim+do+site+e+quero+falar+com+a+central.`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 glass-panel rounded-xl text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-colors flex items-center gap-2 text-xs font-semibold"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{MAIN_WHATSAPP_FORMATTED}</span>
              </a>
            </div>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>CNPJ: {CLINIC_CNPJ}</span>
              </div>
              <div className="text-slate-500">
                Responsabilidade Técnica Biomédica Habilitada
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold text-gold-200 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Navegação</span>
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#procedimentos" className="hover:text-gold-300 transition-colors">
                  Procedimentos
                </a>
              </li>
              <li>
                <a href="#promo-especial" className="hover:text-gold-300 transition-colors">
                  Promoção do Mês
                </a>
              </li>
              <li>
                <a href="#antes-depois" className="hover:text-gold-300 transition-colors">
                  Antes & Depois
                </a>
              </li>
              <li>
                <a href="#unidades" className="hover:text-gold-300 transition-colors">
                  20 Clínicas no Brasil
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-gold-300 transition-colors">
                  Depoimentos Reais
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-gold-300 transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Procedimentos em Destaque */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-gold-200 uppercase tracking-wider">
              Destaques Clínicos
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center justify-between">
                <span>Toxina Botulínica 3 Regiões</span>
                <span className="text-gold-400 font-semibold">R$ 549,90</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Preenchimento Labial / Facial 1ml</span>
                <span className="text-gold-400 font-semibold">R$ 499,90</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Ultr@former III Lifting</span>
                <span className="text-gold-400 font-semibold">R$ 599,90</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Harmonização Total da Face (4ml)</span>
                <span className="text-gold-400 font-semibold">R$ 1.999,90</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Combo Cuidado Especial 4 em 1</span>
                <span className="text-gold-400 font-semibold">R$ 998,00</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Bioestimulador de Longa Duração</span>
                <span className="text-gold-400 font-semibold">R$ 1.599,90</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Criolipólise Plus Gordura Zero</span>
                <span className="text-gold-400 font-semibold">R$ 399,90</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Redes de Unidades por Estado */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-gold-200 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              <span>Presença Nacional</span>
            </h4>
            <div className="space-y-2 text-xs">
              {states.map((st) => {
                const count = UNITS_DATA.filter((u) => u.state === st.code).length;
                return (
                  <div key={st.code} className="flex items-center justify-between text-slate-400">
                    <span className="text-slate-300 font-medium">{st.name} ({st.code})</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-300 border border-gold-500/20">
                      {count} {count === 1 ? 'clínica' : 'clínicas'}
                    </span>
                  </div>
                );
              })}
            </div>
            <a
              href="#unidades"
              className="inline-flex items-center gap-1 text-xs text-gold-300 hover:text-gold-100 font-semibold pt-2"
            >
              <span>Ver todos os 20 endereços</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2 text-center md:text-left">
            <span>
              Copyright © {currentYear} — Todos os Direitos Reservados | <strong>HUFF LIFE</strong> (CNPJ {CLINIC_CNPJ})
            </span>
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            {onOpenPrivacy && (
              <button
                onClick={onOpenPrivacy}
                className="hover:text-gold-300 underline underline-offset-4 transition-colors"
              >
                Política de Privacidade
              </button>
            )}
            <span>•</span>
            {onOpenLgpd && (
              <button
                onClick={onOpenLgpd}
                className="hover:text-gold-300 underline underline-offset-4 transition-colors"
              >
                Atendimento LGPD
              </button>
            )}
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-500">
              Feito com excelência e <Heart className="w-3 h-3 text-roseGold-500 fill-roseGold-500 inline" /> para sua beleza
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
