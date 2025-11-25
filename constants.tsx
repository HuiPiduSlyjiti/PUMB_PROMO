import React from 'react';
import { Smartphone, CreditCard, Gift, ShoppingBag } from 'lucide-react';
import { Review, FaqItem, Step } from './types';

// Reliable, persistent avatar images to ensure valid rendering on all platforms
const AVATAR_ALEX = "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80";
const AVATAR_MARINA = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80";
const AVATAR_ANDRIY = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80";

export const HERO_AVATARS = [AVATAR_ALEX, AVATAR_MARINA, AVATAR_ANDRIY];

export const REFERRAL_LINK = "https://pumb.onelink.me/Jrxy/7as222yy";

export const FEATURES = [
  {
    title: "Швидкий старт",
    description: "Реєстрація через Дія займає всього 10 хвилин. Жодних походів у відділення.",
    icon: <Smartphone className="w-6 h-6 text-rose-600" />
  },
  {
    title: "Кредитна чи Дебетова",
    description: "Обирай сам: 500 грн за кредитку або 200 грн за звичайну картку.",
    icon: <CreditCard className="w-6 h-6 text-rose-600" />
  },
  {
    title: "Розіграш iPhone 17",
    description: "Ти стаєш учасником щотижневого розіграшу топових смартфонів автоматично.",
    icon: <Gift className="w-6 h-6 text-rose-600" />
  },
  {
    title: "Прості умови",
    description: "Лише одна покупка від 100 грн активує твій бонус.",
    icon: <ShoppingBag className="w-6 h-6 text-rose-600" />
  }
];

export const STEPS: Step[] = [
  {
    id: 1,
    title: "Встанови застосунок",
    description: "Перейди за спеціальним посиланням та завантаж офіційний додаток банку.",
    icon: <Smartphone className="w-8 h-8 text-white" />
  },
  {
    id: 2,
    title: "Відкрий картку",
    description: "Пройди швидку верифікацію через Дія та обери бажану картку (ВсеМОЖУ або дебетову).",
    icon: <CreditCard className="w-8 h-8 text-white" />
  },
  {
    id: 3,
    title: "Зроби покупку",
    description: "Оплати будь-що карткою на суму від 100 грн (магазин, комуналка, поповнення).",
    icon: <ShoppingBag className="w-8 h-8 text-white" />
  },
  {
    id: 4,
    title: "Забери бонус",
    description: "Отримай кешбек до 500 грн на рахунок та чекай результатів розіграшу iPhone!",
    icon: <Gift className="w-8 h-8 text-white" />
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Олександр М.",
    role: "Студент",
    avatar: AVATAR_ALEX,
    text: "Дуже швидко оформив картку через Дію. 500 гривень прийшли майже одразу після того, як купив продукти в супермаркеті. Додаток зручний, рекомендую!",
    rating: 5
  },
  {
    id: 2,
    name: "Марина К.",
    role: "Фрілансер",
    avatar: AVATAR_MARINA,
    text: "Обрала кредитну картку заради більшого бонусу. 500 грн на дорозі не валяються) Ліміт дали хороший, пільговий період теж радує. Чекаю на iPhone!",
    rating: 5
  },
  {
    id: 3,
    name: "Андрій В.",
    role: "IT-спеціаліст",
    avatar: AVATAR_ANDRIY,
    text: "Чесно кажучи, спочатку не вірив у ці бонуси, але друг скинув лінк. Спробував - все працює. Прозорі умови, жодних прихованих комісій за відкриття.",
    rating: 4
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "Коли нараховується бонус?",
    answer: "Бонус (кешбек) нараховується після того, як ви відкриєте картку та зробите першу оплату нею на суму від 100 грн. Зазвичай кошти надходять протягом кількох днів."
  },
  {
    id: 2,
    question: "Яку картку краще обрати?",
    answer: "Якщо вам потрібен кредитний ліміт — обирайте картку 'ВсеМОЖУ', за неї бонус складає 500 грн. Якщо ви хочете користуватися лише власними коштами — обирайте дебетову картку 'всеКАРТА' з бонусом 200 грн."
  },
  {
    id: 3,
    question: "Чи дійсно картка безкоштовна?",
    answer: "Так, відкриття та обслуговування карток 'всеКАРТА' та 'ВсеМОЖУ' є безкоштовним. Ви не платите за користування карткою."
  },
  {
    id: 4,
    question: "Як взяти участь у розіграші iPhone 17?",
    answer: "Участь у розіграші автоматична для всіх нових клієнтів, які зареєструвалися за реферальним посиланням та виконали умови активації (оплата від 100 грн)."
  }
];