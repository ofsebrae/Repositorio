
import React, { useState } from 'react';
import { Category, ProductType, Lead } from '../types';
import { PRICING_CONFIG } from '../constants';
import { submitLead } from '../services/api';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductType;
  category: Category;
  area: number;
  totalPrice: number;
}

const LeadModal: React.FC<LeadModalProps> = ({ 
  isOpen, onClose, product, category, area, totalPrice 
}) => {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    whatsapp: '',
    consentimento: false
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const lead: Lead = {
      ...formData,
      consentimentoLGPD: formData.consentimento,
      categoria: category,
      produto: product,
      areaM2: area,
      precoCalculado: totalPrice,
      utmSource: new URLSearchParams(window.location.search).get('utm_source') || undefined
    };

    try {
      await submitLead(lead);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-950/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-slate-900 w-full max-w-xl rounded-[40px] border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter text-lime-400 leading-none">Interesse em Expor</h2>
            <p className="text-white/40 text-sm mt-2">Preencha os dados e entraremos em contato.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 space-y-6">
          {status === 'success' ? (
            <div className="text-center py-12 space-y-4 animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-lime-400 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-950">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-2xl font-black uppercase">Recebemos seu interesse!</h3>
              <p className="text-white/60">Um de nossos consultores entrará em contato em breve para oficializar sua participação.</p>
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-left mt-8">
                 <p className="text-[10px] font-bold uppercase text-white/40 mb-2">Resumo da Configuração</p>
                 <div className="font-bold">{PRICING_CONFIG.products[product].label}</div>
                 <div className="text-sm text-white/60">Categoria: {category}</div>
                 <div className="text-xl font-black text-lime-400 mt-2">{formatBRL(totalPrice)}</div>
              </div>
              <button onClick={onClose} className="w-full mt-6 py-4 bg-white text-blue-950 font-bold rounded-full">Fechar</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-white/40 px-1">Nome Completo</label>
                  <input required placeholder="Seu nome" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-lime-400 focus:outline-none transition-all" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-white/40 px-1">Empresa</label>
                  <input required placeholder="Nome da empresa" value={formData.empresa} onChange={e => setFormData({...formData, empresa: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-lime-400 focus:outline-none transition-all" />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-white/40 px-1">E-mail Corporativo</label>
                <input required type="email" placeholder="email@empresa.com.br" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-lime-400 focus:outline-none transition-all" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-white/40 px-1">WhatsApp</label>
                <input required placeholder="(00) 00000-0000" value={formData.whatsapp} onChange={e => setFormData({...formData, whatsapp: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-lime-400 focus:outline-none transition-all" />
              </div>

              <div className="p-4 bg-blue-800/20 rounded-2xl border border-blue-400/20 flex gap-4 items-center">
                 <div className="text-lime-400 font-bold text-lg">
                    {formatBRL(totalPrice)}
                 </div>
                 <div className="text-[10px] font-bold uppercase text-white/40 leading-tight">
                    Configuração:<br/>{PRICING_CONFIG.products[product].label}
                 </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer group mt-4">
                 <input required type="checkbox" checked={formData.consentimento} onChange={e => setFormData({...formData, consentimento: e.target.checked})} className="mt-1 w-5 h-5 rounded border-white/10 bg-white/5 text-lime-400 focus:ring-lime-400" />
                 <span className="text-xs text-white/50 group-hover:text-white/80 transition-colors leading-relaxed">
                   Declaro que li e concordo com os termos de uso e política de privacidade (LGPD) da INDEX Stands e FIEB.
                 </span>
              </label>

              {status === 'error' && (
                <p className="text-red-400 text-xs font-bold text-center">Ocorreu um erro. Tente novamente.</p>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full py-5 bg-lime-400 text-blue-950 font-black rounded-full text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none uppercase"
              >
                {status === 'loading' ? 'Enviando...' : 'Confirmar Interesse'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadModal;
