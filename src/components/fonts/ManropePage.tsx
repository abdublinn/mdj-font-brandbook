import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight, AlertTriangle } from 'lucide-react';

export default function ManropePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-[#f8f9fa] to-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0071e3]/5 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <span className="text-[#0071e3] font-medium text-sm uppercase tracking-wider">Гибридный гротеск</span>
              <h1 className="font-manrope text-6xl md:text-7xl lg:text-8xl font-extrabold mt-4 mb-6 leading-none tracking-tight">
                Man
                <span className="text-[#0071e3]">rope</span>
              </h1>
              <p className="text-xl text-gray-600 mb-4 max-w-md">
                Гибрид между гуманистическим и геометрическим гротеском
              </p>
              <p className="text-gray-500 mb-8">
                Михаил Шаранда · 8 весов (200–800)
              </p>
              
              {/* Hybrid Indicator */}
              <div className="inline-flex items-center gap-4 px-6 py-3 bg-white rounded-full shadow-lg">
                <span className="text-sm text-gray-600">Геометрия</span>
                <div className="w-16 h-0.5 bg-gradient-to-r from-gray-800 to-[#0071e3] relative">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-800 rounded-full" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#0071e3] rounded-full" />
                </div>
                <span className="text-sm text-gray-600">Гуманизм</span>
              </div>
            </div>

            {/* Aperture Demo */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <h3 className="font-wix font-bold text-lg mb-6 text-gray-400">Открытые апертуры</h3>
              <div className="relative h-64 flex items-center justify-center bg-gray-50 rounded-2xl">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 256">
                  <circle cx="200" cy="128" r="80" fill="none" stroke="#0071e3" strokeWidth="2" strokeDasharray="8 4" opacity="0.5" />
                </svg>
                <span className="font-manrope text-[200px] font-semibold text-[#1a1a1a] leading-none">
                  с
                </span>
              </div>
              <p className="text-center text-gray-500 mt-4 text-sm">
                «Явно спроектированная кириллица»
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Balance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Точка равновесия</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Баланс между геометрией и гуманизмом
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Геометрия', desc: 'Рациональность, структура, технологичность. Прямые линии и чистые формы.', icon: '◻' },
              { title: 'Manrope', desc: 'Баланс между тёплым и рациональным. Сдержанность без холодности.', icon: '⚖', highlight: true },
              { title: 'Гуманизм', desc: 'Рукописные основы, динамика штрихов, эмоциональность.', icon: '✒' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 rounded-2xl ${item.highlight ? 'bg-[#1a1a1a] text-white scale-105' : 'bg-gray-50'}`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-2xl ${item.highlight ? 'bg-white/10' : 'bg-white'}`}>
                  {item.icon}
                </div>
                <h3 className="font-wix font-bold text-xl mb-4">{item.title}</h3>
                <p className={item.highlight ? 'text-gray-400' : 'text-gray-600'}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Weights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Сохраняет характер во всех весах</h2>
            <p className="text-gray-600">Нейтральность с характером</p>
          </motion.div>

          <div className="bg-white rounded-3xl p-8 shadow-sm">
            {[
              { weight: 200, label: 'ExtraLight', text: 'Экстралёгкий' },
              { weight: 300, label: 'Light', text: 'Лёгкий' },
              { weight: 400, label: 'Regular', text: 'Регулярный' },
              { weight: 500, label: 'Medium', text: 'Средний' },
              { weight: 600, label: 'SemiBold', text: 'Полужирный' },
              { weight: 700, label: 'Bold', text: 'Жирный' },
              { weight: 800, label: 'ExtraBold', text: 'Экстражирный' },
            ].map((item, index) => (
              <motion.div
                key={item.weight}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between py-5 border-b border-gray-100 last:border-0 hover:bg-gray-50 hover:px-4 transition-all -mx-4"
              >
                <span 
                  className="font-manrope text-3xl md:text-4xl"
                  style={{ fontWeight: item.weight }}
                >
                  {item.text}
                </span>
                <span className="text-gray-400 text-sm font-mono">
                  {item.label} · {item.weight}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* UI Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Структурированность с мягкостью</h2>
            <p className="text-gray-600">Идеален для UI-элементов</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-6">Кнопка действия</h3>
              <button className="px-8 py-4 bg-[#0071e3] text-white rounded-full font-manrope font-semibold hover:scale-105 transition-transform">
                Добавить в корзину
              </button>
              
              <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-6 mt-10">Системное уведомление</h3>
              <div className="bg-white border-l-4 border-green-500 p-4 rounded-lg shadow-sm">
                <p className="font-manrope font-medium">Товар добавлен в избранное</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-6">Инфографика / Спецификации</h3>
              <div className="space-y-4">
                {[
                  { label: 'Вес', value: '1.2 кг', width: '75%' },
                  { label: 'Размер', value: 'Medium', width: '60%' },
                  { label: 'Материал', value: 'Алюминий', width: '90%' },
                  { label: 'Срок', value: '14 дней', width: '45%' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="font-manrope font-semibold w-20 text-sm">{item.label}</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#1a1a1a] rounded-full" style={{ width: item.width }} />
                    </div>
                    <span className="font-manrope font-bold w-20 text-right text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conflict Warning */}
      <section className="py-20 bg-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-10 border-2 border-red-200 shadow-xl"
          >
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <div>
                <h3 className="font-wix text-2xl font-bold text-red-600 mb-4">Не смешивать с Golos Text</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Шрифты слишком похожи по характеру — оба гуманистические гротески с нейтральным тоном. 
                  Их сочетание создаёт визуальный «шум» без смыслового контраста.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Manrope</p>
                    <p className="font-manrope text-3xl">Текст образец</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Golos Text</p>
                    <p className="font-golos text-3xl">Текст образец</p>
                  </div>
                </div>
                <p className="text-red-500 text-sm mt-4 text-center font-medium">
                  Слишком близкие характеры для парного использования
                </p>
              </div>
            </div>
          </motion.div>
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
                Где использовать
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Альтернатива основному тексту', desc: 'Если Golos Text кажется недостаточно «мягким»' },
                  { title: 'UI-элементы', desc: 'Кнопки, уведомления, навигация' },
                  { title: 'Сложная инфографика', desc: 'Множество подписей, технические разделы' },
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
                  { title: 'Парный набор с Golos', desc: 'Выберите один: либо Manrope, либо Golos Text' },
                  { title: 'Смешение в одной системе', desc: 'Используйте только один гротеск' },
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

      {/* Navigation */}
      <section className="py-12 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <Link 
              to="/fonts/golos" 
              className="text-gray-600 hover:text-[#0071e3] transition-colors flex items-center gap-2"
            >
              ← Golos Text
            </Link>
            <Link 
              to="/fonts/wix" 
              className="text-[#0071e3] hover:text-[#005bb5] transition-colors flex items-center gap-2"
            >
              Следующий: Wix Madefor <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
