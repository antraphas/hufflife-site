import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { MAIN_WHATSAPP_PHONE, MAIN_WHATSAPP_FORMATTED } from '../../data/hufflifeData';
import { MegaMenu } from './MegaMenu';
import { ServicesMegaMenu } from './ServicesMegaMenu';
import { DynamicHeaderTicker } from './DynamicHeaderTicker';
import { Procedure } from '../../types';

interface NavbarProps {
  onSelectUnit?: (unitId: string) => void;
  onSelectService?: (service: Procedure) => void;
  onOpenPrivacy?: () => void;
  onOpenLgpd?: () => void;
  onGoHome?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectUnit,
  onSelectService,
  onGoHome,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unitsMegaMenuOpen, setUnitsMegaMenuOpen] = useState(false);
  const [servicesMegaMenuOpen, setServicesMegaMenuOpen] = useState(false);

  // Passive scroll listener
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when any MegaMenu or Mobile Menu is open
  useEffect(() => {
    if (unitsMegaMenuOpen || servicesMegaMenuOpen || mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [unitsMegaMenuOpen, servicesMegaMenuOpen, mobileMenuOpen]);

  // Close menus on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setUnitsMegaMenuOpen(false);
        setServicesMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Dynamic Alternating Header Ticker (Home Original, Promo, Serviços, Localidades) */}
      <DynamicHeaderTicker
        onOpenPromo={() => {
          if (onGoHome) onGoHome();
          setTimeout(() => {
            const el = document.getElementById('promo-especial');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        onOpenServices={() => {
          setServicesMegaMenuOpen(true);
        }}
        onOpenUnits={() => {
          setUnitsMegaMenuOpen(true);
        }}
      />

      {/* Main Spacious & Balanced Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled ? 'bg-[#06080E]/95 shadow-xl border-b border-gold-500/15 py-3' : 'bg-[#06080E]/85 backdrop-blur-md py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            
            {/* Brand Logo */}
            <a
              href="#"
              onClick={(e) => {
                if (onGoHome) {
                  e.preventDefault();
                  onGoHome();
                }
              }}
              className="flex items-center gap-3.5 group shrink-0"
            >
              <div className="relative">
                <img
                  src="/assets/logo-huff-life.png"
                  alt="Huff Life Clínica de Estética"
                  className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-gradient-gold leading-none">
                  HUFF LIFE
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-champagne-400 font-semibold mt-1">
                  Estética & Emagrecimento
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links - Perfectly Proportioned */}
            <nav className="hidden lg:flex items-center gap-2 xl:gap-3 justify-end flex-1">
              
              {/* Serviços MegaMenu Trigger */}
              <button
                onClick={() => {
                  setServicesMegaMenuOpen(!servicesMegaMenuOpen);
                  setUnitsMegaMenuOpen(false);
                }}
                className={`px-3.5 py-2 text-xs xl:text-sm font-bold transition-all rounded-xl flex items-center gap-1.5 border ${
                  servicesMegaMenuOpen
                    ? 'bg-gold-400 text-slate-950 border-gold-400 shadow-md shadow-gold-500/20'
                    : 'text-gold-300 bg-gold-500/10 hover:bg-gold-500/20 border-gold-500/30'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Serviços</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <a
                href="#promo-especial"
                onClick={() => { if (onGoHome) onGoHome(); }}
                className="px-3.5 py-2 text-xs xl:text-sm font-semibold text-slate-300 hover:text-gold-300 transition-colors rounded-xl hover:bg-gold-500/10 flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Promo</span>
                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-gradient-to-r from-roseGold-500 to-gold-500 text-white shadow-sm">
                  10%
                </span>
              </a>

              <a
                href="#antes-depois"
                onClick={() => { if (onGoHome) onGoHome(); }}
                className="px-3.5 py-2 text-xs xl:text-sm font-semibold text-slate-300 hover:text-gold-300 transition-colors rounded-xl hover:bg-gold-500/10"
              >
                Antes & Depois
              </a>

              {/* 20 Clínicas MegaMenu Trigger */}
              <button
                onClick={() => {
                  setUnitsMegaMenuOpen(!unitsMegaMenuOpen);
                  setServicesMegaMenuOpen(false);
                }}
                className={`px-3.5 py-2 text-xs xl:text-sm font-bold transition-all rounded-xl flex items-center gap-1.5 border ${
                  unitsMegaMenuOpen
                    ? 'bg-gold-400 text-slate-950 border-gold-400 shadow-md shadow-gold-500/20'
                    : 'text-gold-300 bg-gold-500/10 hover:bg-gold-500/20 border-gold-500/30'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>20 Clínicas no Brasil</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${unitsMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <a
                href="#depoimentos"
                onClick={() => { if (onGoHome) onGoHome(); }}
                className="px-3.5 py-2 text-xs xl:text-sm font-semibold text-slate-300 hover:text-gold-300 transition-colors rounded-xl hover:bg-gold-500/10"
              >
                Depoimentos
              </a>

              <a
                href="#faq"
                onClick={() => { if (onGoHome) onGoHome(); }}
                className="px-3.5 py-2 text-xs xl:text-sm font-semibold text-slate-300 hover:text-gold-300 transition-colors rounded-xl hover:bg-gold-500/10"
              >
                Dúvidas
              </a>

            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-200 hover:text-white glass-panel rounded-xl border border-gold-500/20"
              aria-label="Abrir menu de navegação"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Services MegaMenu Component */}
      <ServicesMegaMenu
        isOpen={servicesMegaMenuOpen}
        onClose={() => setServicesMegaMenuOpen(false)}
        onSelectService={(service) => {
          setServicesMegaMenuOpen(false);
          if (onSelectService) onSelectService(service);
        }}
      />

      {/* Units MegaMenu Component */}
      <MegaMenu
        isOpen={unitsMegaMenuOpen}
        onClose={() => setUnitsMegaMenuOpen(false)}
        onSelectUnit={(unitId) => {
          setUnitsMegaMenuOpen(false);
          if (onSelectUnit) onSelectUnit(unitId);
        }}
      />

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-[96px] z-50 bg-[#07090F] border-b border-gold-500/20 shadow-2xl overflow-y-auto max-h-[calc(100vh-96px)]"
          >
            <div className="max-w-7xl mx-auto px-5 py-6 space-y-4">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setServicesMegaMenuOpen(true);
                  }}
                  className="p-3.5 font-semibold text-gold-300 bg-gold-500/10 rounded-xl border border-gold-500/30 text-left flex items-center justify-between"
                >
                  <span>Serviços ✨</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <a
                  href="#promo-especial"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onGoHome) onGoHome();
                  }}
                  className="p-3.5 font-semibold text-slate-200 bg-obsidian-850 rounded-xl hover:text-gold-300 flex items-center justify-between border border-gold-500/10"
                >
                  <span>Promo</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-roseGold-500 text-white">
                    10%
                  </span>
                </a>

                <a
                  href="#antes-depois"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onGoHome) onGoHome();
                  }}
                  className="p-3.5 font-semibold text-slate-200 bg-obsidian-850 rounded-xl hover:text-gold-300 border border-gold-500/10"
                >
                  Antes & Depois
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setUnitsMegaMenuOpen(true);
                  }}
                  className="p-3.5 font-semibold text-gold-300 bg-gold-500/10 rounded-xl border border-gold-500/30 text-left flex items-center justify-between"
                >
                  <span>20 Clínicas 📍</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <a
                  href="#depoimentos"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onGoHome) onGoHome();
                  }}
                  className="p-3.5 font-semibold text-slate-200 bg-obsidian-850 rounded-xl hover:text-gold-300 border border-gold-500/10"
                >
                  Depoimentos
                </a>

                <a
                  href="#faq"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onGoHome) onGoHome();
                  }}
                  className="p-3.5 font-semibold text-slate-200 bg-obsidian-850 rounded-xl hover:text-gold-300 border border-gold-500/10"
                >
                  Dúvidas
                </a>
              </div>

              <div className="pt-3 border-t border-gold-500/10 space-y-2">
                <a
                  href={`https://api.whatsapp.com/send?phone=55${MAIN_WHATSAPP_PHONE}&text=Ol%C3%A1!+Gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o+gratuita+na+Huff+Life.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 text-xs font-bold text-center text-slate-950 bg-gradient-to-r from-gold-300 via-gold-400 to-champagne-300 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20"
                >
                  <span>Agendar Avaliação Grátis no WhatsApp</span>
                </a>

                <div className="text-center text-[11px] text-slate-400 pt-1">
                  Central Nacional: <strong>{MAIN_WHATSAPP_FORMATTED}</strong>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
