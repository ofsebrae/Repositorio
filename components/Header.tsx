
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="px-6 py-6 flex justify-between items-center w-full max-w-7xl mx-auto">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-lime-400 rounded-lg flex items-center justify-center font-black text-blue-950 text-xl">S</div>
        <span className="font-bold text-xl tracking-tight hidden sm:inline">STANDS INDEX</span>
      </div>
      
      <div className="flex items-center gap-6">
        {/* Logotipos Placeholders alinhados à direita como na referência */}
        <div className="flex items-center gap-4 opacity-70 grayscale hover:grayscale-0 transition-all">
          <div className="text-[10px] font-bold border border-white/20 px-2 py-1 rounded">FIEB</div>
          <div className="text-[10px] font-bold border border-white/20 px-2 py-1 rounded">SESI</div>
          <div className="text-[10px] font-bold border border-white/20 px-2 py-1 rounded">SENAI</div>
          <div className="text-[10px] font-bold border border-white/20 px-2 py-1 rounded">IEL</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
