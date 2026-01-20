
import React from 'react';
import { Category, ProductType } from '../types';
import { PRICING_CONFIG } from '../constants';

interface ConfiguratorProps {
  product: ProductType;
  setProduct: (p: ProductType) => void;
  category: Category;
  setCategory: (c: Category) => void;
  area: number;
  setArea: (a: number) => void;
  price: number;
}

const Configurator: React.FC<ConfiguratorProps> = ({ 
  product, setProduct, category, setCategory, area, setArea, price 
}) => {
  const formatBRL = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Category Selection */}
      <div className="bg-white/5 p-1 rounded-2xl flex gap-1 border border-white/10">
        <button
          onClick={() => setCategory(Category.ASSOCIADA)}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
            category === Category.ASSOCIADA 
            ? 'bg-white text-blue-950 shadow-lg' 
            : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          Associada
        </button>
        <button
          onClick={() => setCategory(Category.NAO_ASSOCIADA)}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
            category === Category.NAO_ASSOCIADA 
            ? 'bg-white text-blue-950 shadow-lg' 
            : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          Não Associada
        </button>
      </div>

      {/* Product Type Selection */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-white/40 px-1">Tipo de Stand</label>
        <div className="grid grid-cols-1 gap-2">
          {Object.entries(PRICING_CONFIG.products).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setProduct(key as ProductType)}
              className={`text-left p-4 rounded-2xl border transition-all ${
                product === key 
                ? 'bg-blue-600/30 border-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.2)]' 
                : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm">{config.label}</span>
                {product === key && <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Conditional Area Input */}
      {product === ProductType.APENAS_PISO && (
        <div className="space-y-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <label className="text-xs font-bold uppercase tracking-widest text-white/40 px-1">Área Desejada (m²)</label>
          <div className="relative">
             <input 
              type="number"
              min="1"
              max="200"
              value={area}
              onChange={(e) => setArea(Math.max(1, parseInt(e.target.value) || 0))}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xl font-bold focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-white/40">m²</span>
          </div>
        </div>
      )}

      {/* Final Price Card */}
      <div className="bg-lime-400 p-6 rounded-3xl text-blue-950 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-blue-950/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
        <span className="text-xs font-black uppercase tracking-tighter opacity-60">Valor Estimado</span>
        <div className="text-4xl lg:text-5xl font-black tracking-tighter mt-1">
          {formatBRL(price)}
        </div>
        <div className="mt-2 text-[10px] font-bold uppercase tracking-widest opacity-40">
           {PRICING_CONFIG.products[product].unitLabel} {product === ProductType.APENAS_PISO ? `para ${area}m²` : ''}
        </div>
      </div>
    </div>
  );
};

export default Configurator;
