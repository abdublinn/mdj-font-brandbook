import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';

export default function GolosPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-[#1a1a1a] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ff6b35]/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Основной текст</span>
              <h1 className="font-golos text-6xl md:text-7xl lg:text-8xl font-black mt-4 mb-6 leading-none">
                Golos
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Text</span>
              </h1>
              <p className="text-xl text-gray-400 mb-4 max-w-md">
                Гуманистический гротеск для государственных и социальных сервисов
              </p>
              <p className="text-gray-500 mb-8">
                Паратайп · 6 весов (400–900) · Вариативный
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Нативная кириллица</span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Высокий x-height</span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">Экранная оптимизация</span>
              </div>
            </div>

            {/* Weight Demo */}
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <h3 className="font-wix font-bold text-lg mb-6 text-gray-400">Начертания</h3>
              <div className="space-y-4">
                {[
                  { weight: 400, label: 'Regular', text: 'Гуманистический' },
                  { weight: 500, label: 'Medium', text: 'гротеск для' },
                  { weight: 600, label: 'SemiBold', text: 'государственных' },
                  { weight: 700, label: 'Bold', text: 'и социальных' },
                  { weight: 800, label: 'ExtraBold', text: 'сервисов от' },
                  { weight: 900, label: 'Black', text: 'Паратайп' },
                ].map((item) => (
                  <div key={item.weight} className="flex items-center gap-4 group">
                    <span className="text-gray-500 text-sm w-24">{item.label}</span>
                    <span 
                      className="text-2xl group-hover:text-[#ff6b35] transition-colors"
                      style={{ fontFamily: 'var(--font-golos)', fontWeight: item.weight }}
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Почему Golos Text</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Оптимизирован для чтения на экранах
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Высокий x-height', desc: 'Увеличенная высота строчных букв обеспечивает отличную читаемость в мелких кеглях (16–18px)' },
              { title: 'Закрытые апертуры', desc: 'Плотные формы со сближенными контурами создают устойчивый текстовый блок без «дыр»' },
              { title: 'Вариативный', desc: 'Один файл содержит весь диапазон начертаний от Regular (400) до Black (900)' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gray-50 rounded-2xl"
              >
                <div className="w-12 h-12 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-[#ff6b35] font-bold">{index + 1}</span>
                </div>
                <h3 className="font-wix font-bold text-xl mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cyrillic */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Почему подходит МДЖ</span>
              <h2 className="font-wix text-4xl font-bold mt-4 mb-6">
                Нативная кириллица,
                <br />не адаптация с латиницы
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Для бренда, работающего исключительно на русском языке, это принципиально. 
                Буквы выглядят органично и правильно, как должны выглядеть в классической кириллической традиции.
              </p>
              <div className="flex flex-wrap gap-3">
                {['д — корректная форма', 'э — нативное начертание', 'Я — пропорциональна', 'Й — правильный акцент'].map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-white rounded-full text-sm border border-gray-200">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {['д', 'э', 'Я', 'Й'].map((letter) => (
                <div 
                  key={letter}
                  className="aspect-square bg-white rounded-2xl flex items-center justify-center text-8xl font-golos font-medium hover:border-[#ff6b35] hover:text-[#ff6b35] transition-colors border-2 border-transparent"
                >
                  {letter}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Good */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />
                Применять
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Основной текст', desc: '16–18px на сайте · Оптимальная читаемость на экранах' },
                  { title: 'E-commerce', desc: 'Карточки товаров · Все элементы: названия, цены, параметры' },
                  { title: 'Технические подписи', desc: 'Артикулы, характеристики · Инфографика и субтитры в видео' },
                  { title: 'Универсальность', desc: 'Единственный шрифт системы · Максимальная простота' },
                ].map((item) => (
                  <div key={item.title} className="p-5 bg-green-50 rounded-xl border border-green-100">
                    <h4 className="font-medium text-green-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-green-700">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bad */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />
                Не применять
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Заголовки крупно', desc: 'Выше 40px (кегль >40) · Нейтральность превращается в монотонность' },
                  { title: 'Декоративный контекст', desc: 'Эмоциональные акценты · Требуется выразительность, а не нейтральность' },
                  { title: 'Смешение с Manrope', desc: 'Шрифты слишком похожи по характеру · Выберите один' },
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

      {/* Size Scale */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Диапазон применения</h2>
            <p className="text-gray-400">От 16px до 40px — оптимальная зона комфорта</p>
          </motion.div>

          <div className="space-y-6">
            {[
              { size: '16px', text: 'Основной текст сайта', opacity: 0.9 },
              { size: '18px', text: 'Увеличенный текст для комфорта', opacity: 1 },
              { size: '24px', text: 'Подзаголовки карточек', opacity: 1, accent: true },
              { size: '32px', text: 'Средние акценты', opacity: 1, accent: true },
              { size: '40px', text: 'Лимит эффективности ↑', opacity: 1, accent: true, limit: true },
              { size: '48px', text: 'Слишком монотонно', opacity: 0.3, strike: true },
            ].map((item, index) => (
              <motion.div
                key={item.size}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-8"
              >
                <span className="text-gray-500 font-mono w-16">{item.size}</span>
                <span 
                  className={`flex-1 font-golos ${item.limit ? 'text-[#ff6b35]' : ''} ${item.strike ? 'line-through' : ''}`}
                  style={{ fontSize: item.size, opacity: item.opacity }}
                >
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <Link 
              to="/fonts/commissioner" 
              className="text-gray-600 hover:text-[#ff6b35] transition-colors flex items-center gap-2"
            >
              ← Commissioner
            </Link>
            <Link 
              to="/fonts/manrope" 
              className="text-[#ff6b35] hover:text-[#e55a2b] transition-colors flex items-center gap-2"
            >
              Следующий: Manrope <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
