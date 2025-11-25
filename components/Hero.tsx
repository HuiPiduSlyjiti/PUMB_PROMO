import React from 'react';
import BankCard from './UI/BankCard';
import Button from './Button';
import { REFERRAL_LINK, HERO_AVATARS } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute -bottom-32 -left-20 w-[500px] h-[500px] bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text */}
          <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-sm font-semibold mb-6 border border-rose-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              Лімітована пропозиція
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              Твій бонус <span className="text-rose-600">500 ₴</span> <br />
              та шанс на <span className="text-indigo-600">iPhone 17</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Відкрий картку ПУМБ безкоштовно за 10 хвилин. Отримай гарантований грошовий бонус та бери участь у щотижневому розіграші смартфонів.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button href={REFERRAL_LINK} fullWidth className="sm:w-auto">
                Забрати бонус
              </Button>
              <div className="flex items-center gap-4 text-sm text-slate-500 px-4">
                 <div className="flex -space-x-2">
                    {HERO_AVATARS.map((src, i) => (
                        <img key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src={src} alt="User avatar"/>
                    ))}
                 </div>
                 <p>Вже приєдналось <br/> <span className="font-bold text-slate-700">1200+ людей</span></p>
              </div>
            </div>

            <div className="flex flex-wrap gap-y-2 gap-x-6 justify-center lg:justify-start text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                Безкоштовне відкриття
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                Швидко через Дію
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                Без прихованих комісій
              </div>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="relative flex flex-col items-center lg:items-end">
            <div className="relative mb-6">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-rose-200/40 to-indigo-200/40 rounded-full blur-3xl -z-10"></div>
              
              <div className="relative z-10 perspective-1000">
                <div className="transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-700 ease-out">
                   <BankCard />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl animate-bounce duration-3000 border border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-2 rounded-lg">
                            <span className="text-xl">💸</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Зараховано</p>
                            <p className="font-bold text-green-600">+500 ₴</p>
                        </div>
                    </div>
                </div>

                <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden sm:block">
                     <div className="flex items-center gap-3">
                        <div className="bg-indigo-100 p-2 rounded-lg">
                            <span className="text-xl">📱</span>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Розіграш</p>
                            <p className="font-bold text-indigo-600">iPhone 17</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>

            {/* Diia Registration Badge */}
            <div className="relative z-10 bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-5 animate-fade-in-up transform hover:scale-105 transition-all max-w-sm">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/DiiaLogo.svg/2048px-DiiaLogo.svg.png" alt="Дія" className="w-12 h-auto" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-wide mb-1">Реєстрація через Дія</p>
                  <p className="font-bold text-slate-900 text-lg leading-tight">Займає всього <span className="text-rose-600">10 хвилин</span></p>
                </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;