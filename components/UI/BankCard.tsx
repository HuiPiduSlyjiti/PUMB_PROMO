import React from 'react';

const BankCard: React.FC = () => {
  return (
    <div className="relative w-80 h-52 md:w-96 md:h-60 rounded-2xl shadow-2xl transform transition-transform hover:scale-105 duration-300 overflow-hidden group bg-slate-800 border border-slate-700/30">
      <img 
        src="https://s.mind.ua/img/forall/i/2019/1562067175.jpg" 
        alt="PUMB Bank Card" 
        className="w-full h-full object-cover"
      />
      
      {/* Glossy sheen effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      
      {/* Card Border Highlight */}
      <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none"></div>
    </div>
  );
};

export default BankCard;