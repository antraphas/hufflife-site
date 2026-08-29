import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Check, Send, AlertCircle } from 'lucide-react';
import { CLINIC_CNPJ } from '../../data/hufflifeData';

interface LgpdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LgpdModal: React.FC<LgpdModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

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
          className="relative w-full max-w-2xl bg-[#090D18] glass-panel rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full glass-panel hover:bg-gold-500/20 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Lei Geral de Proteção de Dados (LGPD)</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 mb-1">
            Atendimento LGPD — Huff Life
          </h2>
          <p className="text-xs text-slate-400 mb-6">HUFF LIFE • CNPJ: {CLINIC_CNPJ}</p>

          <div className="space-y-4 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-gold-500/10 pt-4">
            <p>
              O formulário abaixo é destinado a atender questões relacionadas à Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).
            </p>
            <p className="text-slate-400 text-xs">
              O titular possui o direito de solicitar confirmação de tratamento, acesso, correção, anonimização, eliminação ou revogação de consentimento. A Huff Life responderá às solicitações em até 14 dias úteis conforme previsto na legislação.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-2 text-emerald-300 my-6">
                <Check className="w-8 h-8 mx-auto text-emerald-400" />
                <h4 className="font-bold text-sm text-slate-100">Solicitação Enviada com Sucesso!</h4>
                <p className="text-xs">Nossa equipe de DPO entrará em contato pelo e-mail informado no prazo legal.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl glass-panel bg-obsidian-900 border border-gold-500/20 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">E-mail para Contato</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl glass-panel bg-obsidian-900 border border-gold-500/20 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
                    placeholder="seuemail@exemplo.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Descreva sua Solicitação de Dados</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.mensagem}
                    onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl glass-panel bg-obsidian-900 border border-gold-500/20 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
                    placeholder="Informe detalhadamente qual direito do titular você deseja exercer (ex: confirmação, exclusão, correção de dados)..."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-slate-950 font-bold text-xs shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar Solicitação Formal</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
