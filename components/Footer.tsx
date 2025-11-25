import React from 'react';
import Button from './Button';
import { REFERRAL_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Готовий забрати свої гроші?</h3>
            <p className="text-slate-400">Акція обмежена в часі. Не втрачай можливість.</p>
          </div>
          <div>
            <Button href={REFERRAL_LINK} variant="primary" className="bg-white text-slate-900 hover:bg-slate-100 shadow-none">
              Відкрити картку зараз
            </Button>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-sm text-center md:text-left">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p>&copy; {new Date().getFullYear()} Referral Promo Page.</p>
              <p className="mt-2 text-xs text-slate-500">
                Це неофіційний промо-сайт. Всі права на бренд "ПУМБ" належать АТ "ПУМБ". 
                Ліцензія НБУ №8 від 06.10.2011 р.
              </p>
            </div>
            <div className="flex justify-center md:justify-end gap-6">
              <a href="#" className="hover:text-white transition-colors">Умови</a>
              <a href="#" className="hover:text-white transition-colors">Конфіденційність</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;