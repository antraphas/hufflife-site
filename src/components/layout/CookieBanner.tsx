import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, Check } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('hufflife_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('hufflife_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('hufflife_cookie_consent', 'necessary_only');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-lg z-50 glass-panel rounded-2xl p-5 shadow-2xl border border-gold-500/30 bg-[#0C101A]/95"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-gold-300 font-semibold text-sm">
              <Cookie className="w-4 h-4 text-gold-400" />
              <span>Privacidade & Cookies</span>
            </div>
            <button
              onClick={handleDecline}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              aria-label="Fechar banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Utilizamos cookies essenciais e tecnologias semelhantes de acordo com a nossa{' '}
            <button
              onClick={onOpenPrivacy}
              className="text-gold-400 underline hover:text-gold-200 font-medium"
            >
              Política de Privacidade
            </button>
            , para aprimorar sua experiência de navegação e segurança.
          </p>

          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={handleAcceptAll}
              className="flex-1 py-2 px-3 text-xs font-bold text-slate-950 bg-gradient-to-r from-gold-300 to-gold-400 hover:from-gold-200 hover:to-gold-300 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Aceitar Todos</span>
            </button>
            <button
              onClick={handleDecline}
              className="py-2 px-3 text-xs font-medium text-slate-300 hover:text-white glass-panel rounded-xl hover:border-gold-500/30 transition-all"
            >
              Essenciais
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
