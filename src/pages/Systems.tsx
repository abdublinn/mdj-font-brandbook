import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, BookOpen, Check } from 'lucide-react';

export function SystemsList() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Типографические системы</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Две системы
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Выберите подходящую систему в зависимости от канала и цели коммуникации
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* System A */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/systems/a" className="block h-full">
                <div className="h-full bg-gradient-to-br from-[#0071e3]/5 to-white rounded-3xl p-10 border-2 border-[#0071e3]/20 hover:border-[#0071e3] hover:shadow-xl transition-all group">
                  <div className="w-16 h-16 bg-[#0071e3] rounded-2xl flex items-center justify-center mb-8">
                    <Monitor className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-[#0071e3] font-bold text-6xl">А</span>
                  <h2 className="font-wix text-3xl font-bold mt-4 mb-4">Система А</h2>
                  <p className="text-gray-600 mb-6">Golos Text + Wix Madefor Display</p>
                  <p className="text-gray-500 mb-8">
                    Современная система для цифровых каналов. Нейтральность + выразительность.
                  </p>
                  <div className="flex items-center gap-2 text-[#0071e3] font-medium">
                    <span>Подробнее</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* System B */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/systems/b" className="block h-full">
                <div className="h-full bg-gradient-to-br from-[#c75b39]/5 to-white rounded-3xl p-10 border-2 border-[#c75b39]/20 hover:border-[#c75b39] hover:shadow-xl transition-all group">
                  <div className="w-16 h-16 bg-[#c75b39] rounded-2xl flex items-center justify-center mb-8">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-[#c75b39] font-bold text-6xl">Б</span>
                  <h2 className="font-wix text-3xl font-bold mt-4 mb-4">Система Б</h2>
                  <p className="text-gray-600 mb-6">Commissioner + PT Serif</p>
                  <p className="text-gray-500 mb-8">
                    Классическая система для премиальных материалов. Традиция + гибкость.
                  </p>
                  <div className="flex items-center gap-2 text-[#c75b39] font-medium">
                    <span>Подробнее</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SystemAPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#0071e3] to-[#005bb5] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm uppercase tracking-wider">Типографическая система</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mt-4 mb-6">Система А</h1>
            <p className="text-xl text-white/80 mb-4">Golos Text + Wix Madefor Display</p>
            <p className="text-white/60">Для сайта, e-commerce, цифровых каналов</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-wix text-3xl font-bold mb-6">Voice & Body</h2>
              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <span className="text-[#0071e3] text-sm uppercase tracking-wider">Voice</span>
                  <h3 className="font-wix text-2xl font-bold mt-2">Wix Madefor Display</h3>
                  <p className="text-gray-600 mt-2">Выразительный, но сдержанный. Для заголовков и акцентов.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <span className="text-[#0071e3] text-sm uppercase tracking-wider">Body</span>
                  <h3 className="font-golos text-2xl font-bold mt-2">Golos Text</h3>
                  <p className="text-gray-600 mt-2">Нейтральный, функциональный. Для основного текста.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#1a1a1a] rounded-3xl p-10 text-white"
            >
              <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-6">Пример</h3>
              <h4 className="font-wix text-4xl font-bold mb-4">Заголовок страницы</h4>
              <p className="font-golos text-gray-400 leading-relaxed">
                Основной текст набран шрифтом Golos Text. Он обеспечивает отличную читаемость 
                на всех устройствах и размерах экрана. Идеален для длинных текстов и описаний.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Преимущества</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Нативная кириллица',
              'Оптимизирована для экранов',
              'Хорошая читаемость в малых размерах',
              'Современный характер',
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-2xl flex items-center gap-4"
              >
                <Check className="w-5 h-5 text-[#0071e3]" />
                <span className="font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function SystemBPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#c75b39] to-[#a0482d] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm uppercase tracking-wider">Типографическая система</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mt-4 mb-6">Система Б</h1>
            <p className="text-xl text-white/80 mb-4">Commissioner + PT Serif</p>
            <p className="text-white/60">Для каталогов, буклетов, премиальных материалов</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-wix text-3xl font-bold mb-6">Voice & Body</h2>
              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <span className="text-[#c75b39] text-sm uppercase tracking-wider">Voice</span>
                  <h3 className="font-commissioner text-2xl font-bold mt-2">Commissioner</h3>
                  <p className="text-gray-600 mt-2">Тёплый, живой (с Flair 70–80). Для эмоциональных акцентов.</p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl">
                  <span className="text-[#c75b39] text-sm uppercase tracking-wider">Body</span>
                  <h3 className="font-ptserif text-2xl font-bold mt-2">PT Serif</h3>
                  <p className="text-gray-600 mt-2">Классический, надёжный. Для длинных текстов.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#f5f2eb] rounded-3xl p-10"
            >
              <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-6">Пример</h3>
              <h4 className="font-commissioner text-4xl font-bold mb-4 text-[#2c241b]">Заголовок каталога</h4>
              <p className="font-ptserif text-[#6b5d4d] leading-relaxed text-lg">
                Основной текст набран шрифтом PT Serif. Традиционная антиква с отличной кириллицей, 
                протестированная в «Правде». Идеален для премиальных материалов.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Преимущества</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Традиционная антиква',
              'Вариативный Commissioner',
              'Премиальный характер',
              'Классический стиль',
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-2xl flex items-center gap-4"
              >
                <Check className="w-5 h-5 text-[#c75b39]" />
                <span className="font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
