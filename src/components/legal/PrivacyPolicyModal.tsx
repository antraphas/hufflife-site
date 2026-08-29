import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Lock, FileText } from 'lucide-react';
import { CLINIC_CNPJ } from '../../data/hufflifeData';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#090D18] glass-panel rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full glass-panel hover:bg-gold-500/20 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Documento Legal & Privacidade</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 mb-1">
            Política de Privacidade — Huff Life
          </h2>
          <p className="text-xs text-slate-400 mb-6">HUFF LIFE • CNPJ: {CLINIC_CNPJ}</p>

          <div className="space-y-5 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-gold-500/10 pt-4">
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-gold-300 font-serif">1. Compromisso com a sua Privacidade</h3>
              <p>
                A sua privacidade é extremamente importante para nós. É política da Huff Life respeitar a sua privacidade em relação a qualquer informação pessoal que possamos coletar em nosso site e unidades físicas.
              </p>
              <p>
                Trabalhamos com base na Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD), no Código de Defesa do Consumidor (Lei nº 8.078/90) e no Marco Civil da Internet (Lei nº 12.965/14).
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-gold-300 font-serif">2. Coleta e Uso de Informações</h3>
              <p>
                Solicitamos informações pessoais (como nome, telefone de WhatsApp e preferências de procedimentos) apenas quando realmente precisamos delas para lhe fornecer um atendimento personalizado, agendamento de avaliação gratuita ou envio de orçamentos solicitados.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-gold-300 font-serif">3. Armazenamento e Segurança dos Dados</h3>
              <p>
                Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Protegemos os dados dentro de meios comercialmente e tecnicamente aceitáveis pela legislação vigente para evitar perdas, roubos, acessos não autorizados ou divulgação indevida.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-gold-300 font-serif">4. Política de Cookies</h3>
              <p>
                Utilizamos cookies essenciais, analíticos e funcionais para garantir o correto funcionamento da página, navegação responsiva e medição anônima de métricas para aprimorar continuamente sua experiência. Você pode optar por desativar cookies diretamente em seu navegador a qualquer momento.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-gold-300 font-serif">5. Direitos do Titular de Dados</h3>
              <p>
                Você tem o direito de solicitar a confirmação da existência de tratamento de seus dados, retificação, eliminação ou portabilidade a qualquer momento através do nosso canal dedicado de Atendimento LGPD.
              </p>
            </section>
          </div>

          <div className="mt-8 pt-4 border-t border-gold-500/20 text-center">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 font-bold text-xs"
            >
              Compreendi e Concordo
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
