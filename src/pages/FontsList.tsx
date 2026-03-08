import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { fonts } from '../data/fonts';

const categoryLabels: Record<string, string> = {
  sans: 'Sans Serif',
  serif: 'Serif',
  display: 'Display'
};

const categoryColors: Record<string, string> = {
  sans: '#0071e3',
  serif: '#2c241b',
  display: '#ff6b35'
};

export default function FontsList() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Шрифтовой портфель</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              9 шрифтов
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Тщательно отобранные шрифты для разных задач, каналов и контекстов применения
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fonts Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fonts.map((font, index) => (
              <motion.div
                key={font.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/fonts/${font.id}`}
                  className="block bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group h-full border border-transparent hover:border-gray-200"
                >
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${categoryColors[font.category]}15`,
                        color: categoryColors[font.category]
                      }}
                    >
                      {categoryLabels[font.category]}
                    </span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#ff6b35] transition-colors" />
                  </div>

                  {/* Font Preview */}
                  <div className="mb-6">
                    <p
                      className="text-5xl mb-2"
                      style={{ fontFamily: `var(--font-${font.id === 'ptserif' ? 'ptserif' : font.id === 'wix' ? 'wix' : font.id})` }}
                    >
                      Аа
                    </p>
                    <p
                      className="text-2xl"
                      style={{ fontFamily: `var(--font-${font.id === 'ptserif' ? 'ptserif' : font.id === 'wix' ? 'wix' : font.id})` }}
                    >
                      {font.name}
                    </p>
                  </div>

                  {/* Info */}
                  <div className="space-y-3 mb-6">
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Автор:</span> {font.author}
                    </p>
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Веса:</span> {font.weights}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
                    {font.description}
                  </p>

                  {/* Usage Preview */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-500" />
                      <span className="text-gray-600">{font.usage.good[0]}</span>
                    </div>
                    {font.usage.bad.length > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <X className="w-4 h-4 text-red-500" />
                        <span className="text-gray-600">{font.usage.bad[0]}</span>
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">По категориям</h2>
            <p className="text-gray-600">Шрифты сгруппированы по назначению</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sans Serif */}
            <div className="bg-white rounded-2xl p-8">
              <div className="w-12 h-12 bg-[#0071e3]/10 rounded-xl flex items-center justify-center mb-6">
                <span className="font-bold text-[#0071e3]">Ss</span>
              </div>
              <h3 className="font-wix text-xl font-bold mb-4">Sans Serif</h3>
              <p className="text-gray-600 text-sm mb-6">
                Современные шрифты без засечек для экранов и интерфейсов
              </p>
              <ul className="space-y-2">
                {fonts.filter(f => f.category === 'sans').map(font => (
                  <li key={font.id}>
                    <Link
                      to={`/fonts/${font.id}`}
                      className="text-sm text-gray-700 hover:text-[#0071e3] transition-colors"
                    >
                      {font.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Serif */}
            <div className="bg-white rounded-2xl p-8">
              <div className="w-12 h-12 bg-[#2c241b]/10 rounded-xl flex items-center justify-center mb-6">
                <span className="font-serif font-bold text-[#2c241b]">Se</span>
              </div>
              <h3 className="font-wix text-xl font-bold mb-4">Serif</h3>
              <p className="text-gray-600 text-sm mb-6">
                Классические шрифты с засечками для текстов и премиальных материалов
              </p>
              <ul className="space-y-2">
                {fonts.filter(f => f.category === 'serif').map(font => (
                  <li key={font.id}>
                    <Link
                      to={`/fonts/${font.id}`}
                      className="text-sm text-gray-700 hover:text-[#2c241b] transition-colors"
                    >
                      {font.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Display */}
            <div className="bg-white rounded-2xl p-8">
              <div className="w-12 h-12 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center mb-6">
                <span className="font-bold text-[#ff6b35]">Dp</span>
              </div>
              <h3 className="font-wix text-xl font-bold mb-4">Display</h3>
              <p className="text-gray-600 text-sm mb-6">
                Выразительные шрифты для заголовков и акцентов
              </p>
              <ul className="space-y-2">
                {fonts.filter(f => f.category === 'display').map(font => (
                  <li key={font.id}>
                    <Link
                      to={`/fonts/${font.id}`}
                      className="text-sm text-gray-700 hover:text-[#ff6b35] transition-colors"
                    >
                      {font.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
