import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';

export default function CommissionerPage() {
  const [flair, setFlair] = useState(0);
  const [volume, setVolume] = useState(0);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-[#f5f2eb] to-[#e6ddd0]">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#c75b39]/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <span className="text-[#c75b39] font-medium text-sm uppercase tracking-wider">Variable Font</span>
              <h1 
                className="text-6xl md:text-7xl lg:text-8xl font-bold mt-4 mb-6 leading-none"
                style={{ 
                  fontFamily: 'var(--font-commissioner)',
                  fontVariationSettings: `'FLAR' ${flair}, 'VOLM' ${volume}`
                }}
              >
                Commis
                <br />
                sioner
              </h1>
              <p className="text-xl text-gray-600 mb-4 max-w-md">
                Гуманистический гротеск с «почти классическими пропорциями»
              </p>
              <p className="text-gray-500 mb-8">
                Кирилл Блащак · 9 весов · Отличная кириллица
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-white rounded-full text-sm">Вариативный</span>
                <span className="px-4 py-2 bg-white rounded-full text-sm">2 оси</span>
                <span className="px-4 py-2 bg-white rounded-full text-sm">Display</span>
              </div>
            </div>

            {/* Interactive Demo */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="font-wix font-bold text-lg mb-6">Интерактивная демонстрация</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Flair — утолщение терминалов</span>
                    <span className="text-sm text-[#c75b39] font-mono">{flair}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={flair}
                    onChange={(e) => setFlair(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#c75b39]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Volume — клиновидные засечки</span>
                    <span className="text-sm text-[#c75b39] font-mono">{volume}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#c75b39]"
                  />
                </div>

                <div className="pt-6 border-t">
                  <p 
                    className="text-5xl text-center"
                    style={{ 
                      fontFamily: 'var(--font-commissioner)',
                      fontVariationSettings: `'FLAR' ${flair}, 'VOLM' ${volume}`
                    }}
                  >
                    Комиссионер
                  </p>
                </div>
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
            <h2 className="font-wix text-4xl font-bold mb-4">Особенности</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Уникальный вариативный шрифт с двумя осями трансформации
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Flair 0→100', desc: 'От нейтральных прямых окончаний до «античных» терминалов' },
              { title: 'Volume 0→100', desc: 'Добавление объёма через клиновидные засечки' },
              { title: '9 весов', desc: 'Полный диапазон от Thin до Black' },
              { title: 'Кириллица', desc: 'Отличная поддержка русского языка' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-gray-50 rounded-2xl"
              >
                <h3 className="font-wix font-bold text-lg mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Spectrum */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">От гротеска к антикве</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Трансформация характера шрифта
            </p>
          </motion.div>

          <div className="space-y-0">
            {[
              { label: 'Чистый гротеск', text: 'Гуманистический', flair: 0, volm: 0 },
              { label: 'Средние значения', text: 'Переходный', flair: 50, volm: 50 },
              { label: 'Античный характер', text: 'Классический', flair: 100, volm: 100 },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between py-8 border-b border-white/10 hover:bg-white/5 transition-colors px-8 -mx-8"
              >
                <span className="text-sm text-gray-500 uppercase tracking-wider w-48">{item.label}</span>
                <span 
                  className="text-4xl md:text-6xl flex-1 text-center"
                  style={{ 
                    fontFamily: 'var(--font-commissioner)',
                    fontVariationSettings: `'FLAR' ${item.flair}, 'VOLM' ${item.volm}`
                  }}
                >
                  {item.text}
                </span>
                <span className="text-sm text-gray-500 font-mono w-48 text-right">
                  Flar {item.flair} · Volm {item.volm}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice & Body */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Voice & Body</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Рекомендуемое сочетание с другими шрифтами
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#2c241b] to-[#4a3f35] rounded-3xl p-10 text-white">
              <span className="inline-block px-4 py-1 bg-[#c75b39] rounded-full text-sm mb-6">Голос</span>
              <h3 
                className="text-5xl font-bold mb-6"
                style={{ 
                  fontFamily: 'var(--font-commissioner)',
                  fontVariationSettings: `'FLAR' 80, 'VOLM' 20`
                }}
              >
                Commissioner
              </h3>
              <p 
                className="text-lg leading-relaxed opacity-90"
                style={{ 
                  fontFamily: 'var(--font-commissioner)',
                  fontVariationSettings: `'FLAR' 30, 'VOLM' 0`
                }}
              >
                Гибкий инструмент для эмоциональных акцентов. В заголовках с Flair 70–80 — тёплый и живой. 
                В нулевых осях — чистый и функциональный.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 border-2 border-gray-200">
              <span className="inline-block px-4 py-1 bg-gray-100 rounded-full text-sm mb-6">Тело</span>
              <h3 className="font-golos text-5xl font-medium mb-6">Golos Text</h3>
              <p className="font-golos text-lg leading-relaxed text-gray-600">
                Надёжная основа для длинных текстов. Нативная кириллица, отличная читаемость на экранах, 
                нейтральный характер. Идеален для карточек товаров и основного текста сайта.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Usage Guidelines */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Good */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3">
                <Check className="w-6 h-6 text-green-500" />
                Применять
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Заголовки', desc: 'Flair 70–80 · Для эмоционального вовлечения' },
                  { title: 'Соцсети', desc: 'Живые подписи к визуалам · Flair 60, Volume 30' },
                  { title: 'Буклеты', desc: 'Вместо или вместе с антиквой · Flair 20, Volume 10' },
                  { title: 'Гибкость', desc: 'От Thin до Black · 9 весов для иерархии' },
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
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3">
                <X className="w-6 h-6 text-red-500" />
                Зона риска
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Мелкий кегль 12–13px', desc: 'Требует проверки хинтинга на Windows ClearType' },
                  { title: 'Flair >85 в тексте', desc: '«Античные» терминалы создают визуальный шум' },
                  { title: 'Смешение с Manrope', desc: 'Шрифты слишком похожи по характеру' },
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

      {/* Size Range */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Диапазон размеров</h2>
            <p className="text-gray-600">Рекомендуемые кегли для разных задач</p>
          </motion.div>

          <div className="space-y-0 border-l-2 border-gray-200 pl-8">
            {[
              { size: '14px', label: 'Минимум', note: 'Проверить хинтинг', warning: true },
              { size: '24px', label: 'Подзаголовки', note: 'Оптимально', optimal: true },
              { size: '48px', label: 'Заголовки', note: 'Отлично', optimal: true },
              { size: '72px', label: 'Крупный акцент', note: 'Максимум эффекта', optimal: true },
              { size: '120px', label: 'Дисплей', note: 'Hero-секции', optimal: true },
            ].map((item, index) => (
              <motion.div
                key={item.size}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-8 py-6 border-b border-gray-200 hover:bg-white hover:pl-4 transition-all -ml-8 pl-8"
              >
                <span className="text-gray-500 font-mono w-20">{item.size}</span>
                <span 
                  className="flex-1"
                  style={{ 
                    fontFamily: 'var(--font-commissioner)',
                    fontSize: item.size,
                    fontVariationSettings: `'FLAR' 70, 'VOLM' 0`
                  }}
                >
                  {item.label}
                </span>
                <span className={`text-sm ${item.optimal ? 'text-green-600' : item.warning ? 'text-red-500' : 'text-gray-500'}`}>
                  {item.note}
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
              to="/fonts" 
              className="text-gray-600 hover:text-[#c75b39] transition-colors flex items-center gap-2"
            >
              ← Все шрифты
            </Link>
            <Link 
              to="/fonts/golos" 
              className="text-[#c75b39] hover:text-[#a0482d] transition-colors flex items-center gap-2"
            >
              Следующий: Golos Text <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
