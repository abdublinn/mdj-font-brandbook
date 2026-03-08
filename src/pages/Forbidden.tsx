import { motion } from 'framer-motion';
import { X, AlertTriangle, Type, Ban, Eye, Layers } from 'lucide-react';
import { forbiddenFonts, forbiddenTechniques } from '../data/fonts';

export default function Forbidden() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#dc3545] to-[#a02834] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm mb-8">
              <Ban className="w-4 h-4" />
              <span>Запрещено</span>
            </div>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mb-6">
              Чего избегать
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Шрифты, приёмы и техники, которые нельзя использовать в коммуникациях МДЖ
            </p>
          </motion.div>
        </div>
      </section>

      {/* Forbidden Fonts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full text-red-600 text-sm mb-6">
              <Type className="w-4 h-4" />
              <span>Шрифты</span>
            </div>
            <h2 className="font-wix text-4xl font-bold mb-4">Запрещённые шрифты</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Эти шрифты не соответствуют стандартам бренда и не должны использоваться
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forbiddenFonts.map((font, index) => (
              <motion.div
                key={font.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 bg-red-50 rounded-2xl border-2 border-red-100 hover:border-red-300 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
                  <X className="w-5 h-5 text-red-500" />
                  <h3 className="font-wix text-xl font-bold text-red-700">{font.name}</h3>
                </div>
                <p className="text-red-600 text-sm">{font.reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Forbidden Techniques */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm mb-6">
              <AlertTriangle className="w-4 h-4" />
              <span>Приёмы</span>
            </div>
            <h2 className="font-wix text-4xl font-bold mb-4">Запрещённые приёмы</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Техники, которые ухудшают читаемость и нарушают стандарты
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forbiddenTechniques.map((technique, index) => (
              <motion.div
                key={technique.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 bg-white rounded-2xl border-2 border-orange-100 hover:border-orange-300 transition-colors shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Ban className="w-5 h-5 text-orange-500" />
                  <h3 className="font-wix text-lg font-bold text-orange-700">{technique.name}</h3>
                </div>
                <p className="text-gray-600 text-sm">{technique.reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Examples */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full text-purple-600 text-sm mb-6">
              <Eye className="w-4 h-4" />
              <span>Визуальные примеры</span>
            </div>
            <h2 className="font-wix text-4xl font-bold mb-4">Что нельзя делать</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Small Text */}
            <div className="p-8 bg-red-50 rounded-2xl border-2 border-red-200">
              <div className="flex items-center gap-2 mb-6">
                <X className="w-5 h-5 text-red-500" />
                <h3 className="font-wix text-xl font-bold text-red-700">Мелкий текст</h3>
              </div>
              <p className="text-gray-400 text-xs mb-4">
                Этот текст имеет размер 12px. Он почти нечитаем на мобильных устройствах 
                и вызывает напряжение глаз при длительном чтении.
              </p>
              <p className="text-red-600 text-sm font-medium">
                Минимальный кегль: 16px для текста, 14px для подписей
              </p>
            </div>

            {/* Low Contrast */}
            <div className="p-8 bg-gray-100 rounded-2xl border-2 border-gray-300">
              <div className="flex items-center gap-2 mb-6">
                <X className="w-5 h-5 text-red-500" />
                <h3 className="font-wix text-xl font-bold text-red-700">Низкий контраст</h3>
              </div>
              <p className="text-gray-300 text-base mb-4">
                Этот текст имеет недостаточный контраст с фоном. 
                Он плохо читается и создаёт проблемы для людей с нарушениями зрения.
              </p>
              <p className="text-red-600 text-sm font-medium">
                Контраст должен быть минимум 4.5:1 для текста
              </p>
            </div>

            {/* All Caps */}
            <div className="p-8 bg-red-50 rounded-2xl border-2 border-red-200">
              <div className="flex items-center gap-2 mb-6">
                <X className="w-5 h-5 text-red-500" />
                <h3 className="font-wix text-xl font-bold text-red-700">Все заглавные</h3>
              </div>
              <p className="font-wix text-xl font-bold tracking-wider mb-4">
                ВЕСЬ ТЕКСТ ЗАГЛАВНЫМИ БУКВАМИ
              </p>
              <p className="text-red-600 text-sm font-medium">
                Снижает скорость чтения на 30%. Используйте обычный регистр.
              </p>
            </div>

            {/* Too Many Fonts */}
            <div className="p-8 bg-red-50 rounded-2xl border-2 border-red-200">
              <div className="flex items-center gap-2 mb-6">
                <X className="w-5 h-5 text-red-500" />
                <Layers className="w-5 h-5 text-red-500" />
                <h3 className="font-wix text-xl font-bold text-red-700">Смешение шрифтов</h3>
              </div>
              <div className="space-y-2 mb-4">
                <p className="font-serif text-lg">Текст на разных шрифтах</p>
                <p className="font-sans text-lg">создаёт визуальный хаос</p>
                <p className="font-mono text-lg">и отсутствие иерархии</p>
              </div>
              <p className="text-red-600 text-sm font-medium">
                Максимум 2 шрифта в одной системе
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Font Conflicts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Конфликты шрифтов</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Эти шрифты нельзя использовать вместе — они слишком похожи
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="p-8 bg-white rounded-3xl shadow-sm border-2 border-red-200">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h3 className="font-wix text-2xl font-bold text-red-700">Golos Text + Manrope</h3>
                  <p className="text-gray-600">Не смешивать в одной системе</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 p-6 bg-gray-50 rounded-2xl">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Manrope</p>
                  <p className="font-manrope text-3xl">Текст образец</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Golos Text</p>
                  <p className="font-golos text-3xl">Текст образец</p>
                </div>
              </div>

              <p className="text-red-600 text-center mt-6 font-medium">
                Слишком близкие характеры для парного использования
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
