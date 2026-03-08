import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Type, Layout, Monitor, BookOpen, AlertTriangle, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Type,
    title: '9 шрифтов',
    description: 'Тщательно отобранные шрифты для разных задач и каналов',
    link: '/fonts',
    color: '#ff6b35'
  },
  {
    icon: Layout,
    title: '2 системы',
    description: 'Система А для цифры, Система Б для премиальных материалов',
    link: '/systems',
    color: '#0071e3'
  },
  {
    icon: Monitor,
    title: '4 канала',
    description: 'Спецификации для сайта, ВК, субтитров и инфографики',
    link: '/channels',
    color: '#28a745'
  },
  {
    icon: AlertTriangle,
    title: 'Запреты',
    description: 'Чего избегать: шрифты, приёмы, типичные ошибки',
    link: '/forbidden',
    color: '#dc3545'
  },
];

const quickLinks = [
  { path: '/fonts/golos', label: 'Golos Text', desc: 'Основной текст' },
  { path: '/fonts/wix', label: 'Wix Madefor', desc: 'Заголовки' },
  { path: '/fonts/commissioner', label: 'Commissioner', desc: 'Гибкий акцент' },
  { path: '/systems/a', label: 'Система А', desc: 'Сайт и цифра' },
  { path: '/channels/website', label: 'Сайт', desc: 'Типографика веба' },
  { path: '/guide', label: 'Справочник', desc: 'Быстрый доступ' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a]">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-white/20 rounded-full" />
          <div className="absolute bottom-40 right-20 w-96 h-96 border border-white/10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full" />
        </div>
        
        {/* Gradient Orb */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#ff6b35]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#0071e3]/10 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm mb-8">
              <Sparkles className="w-4 h-4 text-[#ff6b35]" />
              <span>Типографические стандарты МДЖ</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-wix text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight"
          >
            Брендбук
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#d4a373]">
              типографики
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-12"
          >
            9 шрифтов, 2 типографических системы, чёткие правила для всех каналов коммуникации
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/fonts"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#ff6b35] text-white rounded-xl font-medium hover:bg-[#e55a2b] transition-colors"
            >
              Изучить шрифты
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/guide"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-xl font-medium hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              <BookOpen className="w-5 h-5" />
              Быстрый справочник
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-4xl font-bold mb-4">Что внутри</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Полный набор инструментов для работы с типографикой во всех каналах коммуникации
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={feature.link}
                  className="block p-8 bg-gray-50 rounded-2xl hover:shadow-xl transition-all duration-300 group h-full"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-wix text-xl font-bold mb-3 group-hover:text-[#ff6b35] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium" style={{ color: feature.color }}>
                    <span>Подробнее</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Type Systems Preview */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Типографические системы</span>
              <h2 className="font-wix text-4xl font-bold mt-4 mb-6">Две системы для разных задач</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Выберите подходящую систему в зависимости от канала и цели коммуникации. 
                Каждая система оптимизирована для своих задач.
              </p>

              <div className="space-y-6">
                <Link to="/systems/a" className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#0071e3]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="font-wix font-bold text-[#0071e3]">А</span>
                    </div>
                    <div>
                      <h3 className="font-wix font-bold text-lg mb-2">Система А</h3>
                      <p className="text-gray-600 text-sm">Golos Text + Wix Madefor Display</p>
                      <p className="text-gray-500 text-sm mt-1">Для сайта, e-commerce, цифровых каналов</p>
                    </div>
                  </div>
                </Link>

                <Link to="/systems/b" className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#c75b39]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="font-wix font-bold text-[#c75b39]">Б</span>
                    </div>
                    <div>
                      <h3 className="font-wix font-bold text-lg mb-2">Система Б</h3>
                      <p className="text-gray-600 text-sm">Commissioner + PT Serif</p>
                      <p className="text-gray-500 text-sm mt-1">Для каталогов, буклетов, премиальных материалов</p>
                    </div>
                  </div>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-[#1a1a1a] rounded-2xl p-8 text-white">
                <div className="space-y-6">
                  <div>
                    <p className="text-gray-500 text-sm mb-2 font-golos">Заголовок H1</p>
                    <p className="font-wix text-4xl font-bold">Современная типографика</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm mb-2 font-golos">Основной текст</p>
                    <p className="font-golos text-base leading-relaxed text-gray-300">
                      Гуманистический гротеск с открытыми апертурами обеспечивает отличную читаемость 
                      на всех устройствах и размерах экрана.
                    </p>
                  </div>
                  <div className="flex gap-4 pt-4">
                    <div className="px-4 py-2 bg-white/10 rounded-lg">
                      <span className="font-wix font-bold text-sm">Кнопка</span>
                    </div>
                    <div className="px-4 py-2 border border-white/20 rounded-lg">
                      <span className="font-golos text-sm">Вторичная</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-xl">
                <p className="font-commissioner text-2xl font-bold text-[#c75b39]">Commissioner</p>
                <p className="text-gray-500 text-sm mt-1">Вариативный шрифт</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Быстрый доступ</h2>
            <p className="text-gray-600">Часто используемые разделы</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={link.path}
                  className="block p-6 bg-gray-50 rounded-xl hover:bg-[#ff6b35] hover:text-white transition-all group text-center"
                >
                  <p className="font-medium mb-1 group-hover:text-white">{link.label}</p>
                  <p className="text-xs text-gray-500 group-hover:text-white/70">{link.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-wix text-4xl font-bold text-white mb-6">
              Начните с быстрого справочника
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Все ключевые правила, размеры и рекомендации в одном месте. 
              Идеально для ежедневной работы.
            </p>
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#ff6b35] text-white rounded-xl font-medium hover:bg-[#e55a2b] transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              Открыть справочник
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
