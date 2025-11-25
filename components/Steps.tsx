import React from 'react';
import { STEPS } from '../constants';

const Steps: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Як отримати гроші?</h2>
          <p className="text-lg text-slate-600">
            Все максимально просто. Чотири кроки відділяють тебе від приємного бонусу.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, index) => (
            <div key={step.id} className="relative group">
              {index !== STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-slate-100 -z-0">
                    <div className="absolute inset-0 bg-rose-200 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
                </div>
              )}
              
              <div className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-rose-100 shadow-sm hover:shadow-xl transition-all duration-300 relative z-10 h-full flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center mb-6 text-white shadow-lg shadow-rose-200 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {step.icon}
                </div>
                
                <div className="absolute top-4 right-4 text-6xl font-black text-slate-50 opacity-50 select-none -z-10 group-hover:text-rose-50 transition-colors">
                  {step.id}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;