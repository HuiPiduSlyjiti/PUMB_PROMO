import React, { useState } from 'react';
import { FAQ_ITEMS, REFERRAL_LINK } from '../constants';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Button from './Button';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Питання та відповіді</h2>
          <p className="text-slate-600">Все, що потрібно знати про умови програми</p>
        </div>

        <div className="space-y-4 mb-12">
          {FAQ_ITEMS.map((item, index) => (
            <div 
              key={item.id} 
              className="bg-white rounded-xl overflow-hidden border border-slate-200 transition-all duration-200 hover:border-rose-200"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-semibold text-slate-900 text-lg">{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-rose-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center pb-4">
          <Button 
            href={REFERRAL_LINK} 
            variant="primary" 
            className="text-lg px-10 py-4 animate-gentle-pulse"
          >
            Забрати 500 грн
          </Button>
        </div>

      </div>
    </section>
  );
};

export default FAQ;