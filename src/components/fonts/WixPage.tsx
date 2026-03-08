import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';

export default function WixPage() {
  const [version, setVersion] = useState<'display' | 'text'>('display');

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-[#faf9f6] to-[#f5f0e8] overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4a373]/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <span className="text-[#d4a373] font-medium text-sm uppercase tracking-wider">Дисплейный шрифт</span>
              <h1 className="font-wix text-5xl md:text-6xl lg:text-7xl font-bold mt-4 mb-6 leading-tight">
                <span className="text-gray-400 font-normal">Выразительный</span>
                <br />
                но сдержанный
              </h1>
              <p className="text-xl text-gray-600 mb-4 max-w-md">
                Дисплейная версия шрифта Станислава Маршеника
              </p>
              <p className="text-gray-500 mb-8">
                5 весов (400–800) · Оптимизирован для крупных кеглей
              </p>
              
              {/* Weights Strip */}
              <div className="flex border-t border-b border-gray-200 py-4">
                {[
                  { w: 400, label: 'Regular' },
                  { w: 500, label: 'Medium' },
                  { w: 600, label: 'SemiBold' },
                  { w: 700, label: 'Bold' },
                  { w: 800, label: 'ExtraBold' },
                ].map((item) => (
                  <div key={item.w} className="flex-1 text-center border-r border-gray-200 last:border-0 hover:bg-gray-100 transition-colors py-2">
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="font-wix text-xl" style={{ fontWeight: item.w }}>Aa</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Version Toggle */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex gap-2 mb-8 p-1 bg-gray-100 rounded-full">
                <button
                  onClick={() => setVersion('display')}
                  className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                    version === 'display' ? 'bg-white shadow-sm' : 'text-gray-500'
                  }`}
                >
                  Display
                </button>
                <button
                  onClick={() => setVersion('text')}
                  className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                    version === 'text' ? 'bg-white shadow-sm' : 'text-gray-500'
                  }`}
                >
                  Text
                </button>
              </div>
              
              <div className="text-center py-12">
                <p 
                  className={`font-wix font-bold transition-all duration-500 ${
                    version === 'display' ? 'text-7xl' : 'text-6xl opacity-70'
                  }`}
                >
                  {version === 'display' ? 'Заголовок' : 'Текст'}
                </p>
              </div>
              
              <p className="text-center text-gray-500 text-sm">
                {version === 'display' 
                  ? 'Display-версия имеет более выразительные пропорции при сохранении читаемости'
                  : 'Text-версия адаптирована для чтения в малых кеглях'
                }
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pairing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Органичная пара с Golos Text</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Идеальное сочетание для современной типографики
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-xl">
            <div className="bg-[#1a1a1a] text-white p-12">
              <span className="text-gray-500 text-sm uppercase tracking-wider">Display</span>
              <h3 className="font-wix text-5xl font-bold mt-4 mb-6 leading-tight">
                Уважает контент,
                <br />не перетягивает внимание
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Wix Madefor Display образует идеальную пару с Golos Text: оба из гуманистической традиции, 
                оба с открытыми апертурами.
              </p>
            </div>
            
            <div className="bg-white p-12 relative">
              <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#d4a373] rounded-full flex items-center justify-center text-white text-xl">
                +
              </div>
              <ul className="space-y-4">
                {[
                  'Гуманистические основы',
                  'Открытые апертуры',
                  'Схожий тон — тёплый, но сдержанный',
                  'Display для заголовков, Golos для текста',
                  'Нет визуального конфликта',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="text-[#d4a373]">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Size Scale */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Оптимальный диапазон кегля</h2>
            <p className="text-gray-600">Рекомендуемые размеры для разных задач</p>
          </motion.div>

          <div className="space-y-0 border-l-2 border-gray-200 pl-8">
            {[
              { size: '16px', label: 'Теряется характер', warning: true },
              { size: '20px', label: 'Минимум', warning: true },
              { size: '32px', label: 'H2 сайта', optimal: true },
              { size: '48px', label: 'H1 сайта', optimal: true },
              { size: '64px', label: 'Баннеры', optimal: true },
              { size: '72px', label: 'Крупный акцент', optimal: true },
            ].map((item, index) => (
              <motion.div
                key={item.size}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-8 py-6 border-b border-gray-200 hover:bg-white hover:pl-4 transition-all -ml-8 pl-8"
              >
                <span className="text-gray-500 font-mono w-16">{item.size}</span>
                <span className="flex-1 font-wix font-bold" style={{ fontSize: item.size }}>
                  {item.label}
                </span>
                <span className={`text-sm ${item.optimal ? 'text-green-600' : 'text-red-500'}`}>
                  {item.optimal ? '✓ Оптимально' : '⚠ Граница риска'}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />
                Где применять
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Дисплейные заголовки', desc: 'H1–H2 на сайте (32–72px) · Достаточно выразительный' },
                  { title: 'ВКонтакте и баннеры', desc: 'Заголовки баннеров и визуалов для соцсетей' },
                  { title: 'Полиграфия', desc: 'Главные заголовки в каталогах и буклетах' },
                ].map((item) => (
                  <div key={item.title} className="p-5 bg-green-50 rounded-xl border border-green-100">
                    <h4 className="font-medium text-green-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-green-700">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />
                Чего избегать
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Тело текста', desc: 'Для этого существует версия Text, но предпочтительнее Golos Text' },
                  { title: 'Мелкие подписи', desc: 'Ниже 20px теряется характер шрифта' },
                ].map((item) => (
                  <div key={item.title} className="p-5 bg-red-50 rounded-xl border border-red-100">
                    <h4 className="font-medium text-red-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-red-700">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mockups */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">В контексте</h2>
            <p className="text-gray-600">Примеры использования</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#2c3e50] to-[#4a6572] rounded-3xl p-10 text-white">
              <span className="text-white/50 text-sm uppercase tracking-wider">Баннер ВКонтакте</span>
              <h3 className="font-wix text-4xl font-bold mt-4 mb-4">
                Новая коллекция
                <br />весна 2024
              </h3>
              <p className="text-white/70">Узнайте первыми о поступлении</p>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <span className="text-gray-400 text-sm uppercase tracking-wider">Каталог</span>
              <h3 className="font-wix text-3xl font-bold mt-4 mb-4">Каталог товаров</h3>
              <p className="font-golos text-gray-600 leading-relaxed">
                Полная линейка продукции с описаниями и спецификациями. 
                Текст набран шрифтом Golos Text для комфортного чтения.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <Link 
              to="/fonts/manrope" 
              className="text-gray-600 hover:text-[#d4a373] transition-colors flex items-center gap-2"
            >
              ← Manrope
            </Link>
            <Link 
              to="/fonts/nunito" 
              className="text-[#d4a373] hover:text-[#b8935f] transition-colors flex items-center gap-2"
            >
              Следующий: Nunito <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
