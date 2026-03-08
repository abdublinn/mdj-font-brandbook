import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, MessageCircle, Video, BarChart3, Check, X, Smartphone, Monitor as MonitorIcon } from 'lucide-react';

export function ChannelsList() {
  const channels = [
    { path: '/channels/website', icon: Monitor, title: 'Сайт', desc: 'Типографика для веба', color: '#0071e3' },
    { path: '/channels/vk', icon: MessageCircle, title: 'ВКонтакте', desc: 'Социальные сети', color: '#0077FF' },
    { path: '/channels/subtitles', icon: Video, title: 'Субтитры', desc: 'Видеоконтент', color: '#ff6b35' },
    { path: '/channels/infographics', icon: BarChart3, title: 'Инфографика', desc: 'Визуализация данных', color: '#28a745' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Каналы коммуникации</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Типографика по каналам
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Спецификации для каждого канала коммуникации
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {channels.map((channel, index) => (
              <motion.div
                key={channel.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={channel.path} className="block h-full">
                  <div 
                    className="h-full rounded-3xl p-10 border-2 hover:shadow-xl transition-all group"
                    style={{ 
                      backgroundColor: `${channel.color}05`,
                      borderColor: `${channel.color}20`
                    }}
                  >
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8"
                      style={{ backgroundColor: channel.color }}
                    >
                      <channel.icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="font-wix text-3xl font-bold mb-4">{channel.title}</h2>
                    <p className="text-gray-500 mb-8">{channel.desc}</p>
                    <div 
                      className="flex items-center gap-2 font-medium"
                      style={{ color: channel.color }}
                    >
                      <span>Подробнее</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function WebsitePage() {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  const desktopSizes = {
    h1: { size: '48px', lineHeight: '1.1', font: 'Wix Madefor Display', weight: 'Bold' },
    h2: { size: '32px', lineHeight: '1.2', font: 'Wix Madefor Display', weight: 'SemiBold' },
    h3: { size: '22px', lineHeight: '1.3', font: 'Golos Text', weight: 'SemiBold' },
    body: { size: '16px', lineHeight: '1.6', font: 'Golos Text', weight: 'Regular' },
  };

  const mobileSizes = {
    h1: { size: '32px', lineHeight: '1.1', font: 'Wix Madefor Display', weight: 'Bold' },
    h2: { size: '24px', lineHeight: '1.2', font: 'Wix Madefor Display', weight: 'SemiBold' },
    h3: { size: '18px', lineHeight: '1.3', font: 'Golos Text', weight: 'SemiBold' },
    body: { size: '15px', lineHeight: '1.5', font: 'Golos Text', weight: 'Regular' },
  };

  const sizes = device === 'desktop' ? desktopSizes : mobileSizes;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#0071e3] to-[#005bb5] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm uppercase tracking-wider">Канал</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mt-4 mb-6">Сайт</h1>
            <p className="text-xl text-white/80">Типографика для веба</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setDevice('desktop')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
                device === 'desktop' 
                  ? 'bg-[#1a1a1a] text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <MonitorIcon className="w-5 h-5" />
              Десктоп
            </button>
            <button
              onClick={() => setDevice('mobile')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
                device === 'mobile' 
                  ? 'bg-[#1a1a1a] text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Smartphone className="w-5 h-5" />
              Мобильные
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Иерархия заголовков</h2>
            <p className="text-gray-600">Система А: Golos Text + Wix Madefor Display</p>
          </motion.div>

          <div className="space-y-8">
            {[
              { tag: 'H1', key: 'h1' as const, sample: 'Заголовок первого уровня' },
              { tag: 'H2', key: 'h2' as const, sample: 'Заголовок второго уровня' },
              { tag: 'H3', key: 'h3' as const, sample: 'Заголовок третьего уровня' },
            ].map((item, index) => (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-gray-50 rounded-2xl border-l-4 border-[#0071e3]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-[#0071e3] text-white text-sm font-bold rounded">{item.tag}</span>
                  <span className="text-gray-500 font-mono text-sm">
                    {sizes[item.key].font} {sizes[item.key].weight} · {sizes[item.key].size} · line-height {sizes[item.key].lineHeight}
                  </span>
                </div>
                <p 
                  className="text-gray-900"
                  style={{ 
                    fontSize: sizes[item.key].size,
                    lineHeight: sizes[item.key].lineHeight,
                    fontFamily: item.key === 'h3' ? 'var(--font-golos)' : 'var(--font-wix)',
                    fontWeight: item.key === 'h1' ? 700 : item.key === 'h2' ? 600 : 600
                  }}
                >
                  {item.sample}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Body Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-gray-50 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-gray-700 text-white text-sm font-bold rounded">Body</span>
              <span className="text-gray-500 font-mono text-sm">
                Golos Text Regular · {sizes.body.size} · line-height {sizes.body.lineHeight}
              </span>
            </div>
            <p 
              className="font-golos text-gray-700 leading-relaxed max-w-2xl"
              style={{ fontSize: sizes.body.size, lineHeight: sizes.body.lineHeight }}
            >
              Оптимальная ширина строки — 65–75 символов. При такой длине глаз не устаёт при переходе 
              с конца одной строки на начало следующей. Это золотое правило веб-типографики, 
              которое обеспечивает комфортное чтение длинных текстов.
            </p>
          </motion.div>
        </div>
      </section>

      {/* UI Elements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Интерфейс: кнопки и навигация</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 bg-green-50 rounded-2xl border-2 border-green-200">
              <div className="flex items-center gap-2 text-green-600 font-medium mb-6">
                <Check className="w-5 h-5" />
                <span>Рекомендуется</span>
              </div>
              <button className="px-6 py-3 bg-[#1a1a1a] text-white rounded-lg font-golos font-medium">
                Отправить заявку
              </button>
              <p className="text-sm text-gray-600 mt-4">
                <strong>Golos Text Medium / SemiBold</strong><br />
                14–16px. Вес обеспечивает читаемость при малых размерах.
              </p>
            </div>

            <div className="p-8 bg-red-50 rounded-2xl border-2 border-red-200 opacity-70">
              <div className="flex items-center gap-2 text-red-600 font-medium mb-6">
                <X className="w-5 h-5" />
                <span>Запрещено</span>
              </div>
              <button className="px-6 py-3 bg-[#1a1a1a] text-white rounded-lg font-golos font-normal">
                Отправить заявку
              </button>
              <p className="text-sm text-gray-600 mt-4">
                <strong>Regular в кнопках</strong><br />
                При малых размерах (14–16px) Regular теряет читаемость.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function VKPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#0077FF] to-[#0055cc] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm uppercase tracking-wider">Канал</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mt-4 mb-6">ВКонтакте</h1>
            <p className="text-xl text-white/80">Основная платформа визуального брендинга</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Форматы публикаций</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { size: '1200×628', label: 'Баннер / Promo', headline: '40–80px', price: '36–48px', font: 'Wix Madefor' },
              { size: '1080×1080', label: 'Квадрат', headline: '48–72px', caption: '20–28px', font: 'Commissioner' },
              { size: '1080×1350', label: 'Портрет', headline: '56–80px', text: '24–32px', font: 'Commissioner' },
            ].map((format, index) => (
              <motion.div
                key={format.size}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <div className="aspect-video bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center text-white font-bold mb-6">
                  {format.size}
                </div>
                <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">{format.label}</p>
                <p className="font-wix text-2xl font-bold mb-4">{format.size}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Заголовок</span>
                    <span className="font-medium">{format.headline}</span>
                  </div>
                  {format.price && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Цена</span>
                      <span className="font-medium">{format.price}</span>
                    </div>
                  )}
                  {format.caption && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Подпись</span>
                      <span className="font-medium">{format.caption}</span>
                    </div>
                  )}
                  {format.text && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Текст</span>
                      <span className="font-medium">{format.text}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Шрифт</span>
                    <span className="font-medium">{format.font}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Requirements */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Технические требования</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <h3 className="font-wix text-xl font-bold mb-4 text-green-400">Правило теней</h3>
              <p className="text-gray-400 mb-6">
                При тексте поверх фотографии — всегда используйте мягкую тень или подложку. 
                Не полагайтесь на контраст фона.
              </p>
              <code className="block p-4 bg-black/30 rounded-lg text-sm font-mono text-gray-300">
                text-shadow: 0 2px 8px rgba(0,0,0,0.6);
              </code>
            </div>

            <div className="bg-white/5 rounded-2xl p-8 border border-red-500/30">
              <h3 className="font-wix text-xl font-bold mb-4 text-red-400">JPEG-сжатие</h3>
              <p className="text-gray-400 mb-6">
                ВКонтакте сжимает изображения. Тонкие штрихи и мелкий текст размываются.
              </p>
              <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
                <p className="text-3xl font-bold text-red-400">18px</p>
                <p className="text-sm text-gray-400">Минимальный кегль для текста поверх изображения</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SubtitlesPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#ff6b35] to-[#e55a2b] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm uppercase tracking-wider">Канал</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mt-4 mb-6">Субтитры</h1>
            <p className="text-xl text-white/80">Техника субтитров для видеоконтента</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Читаемость на любых фонах</h2>
            <p className="text-gray-600">Шрифт должен работать на любом фоне</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { bg: 'bg-gradient-to-b from-gray-800 to-black', label: 'Тёмный фон' },
              { bg: 'bg-gradient-to-b from-gray-100 to-white', label: 'Светлый фон', light: true },
              { bg: 'bg-gradient-to-br from-[#667eea] to-[#764ba2]', label: 'Цветной фон' },
              { bg: 'bg-gradient-to-br from-[#ff6b35] to-[#3b82f6]', label: 'Размытие + движение', blur: true },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`aspect-video ${item.bg} rounded-2xl flex items-center justify-center relative overflow-hidden`}
              >
                {item.blur && <div className="absolute inset-0 backdrop-blur-sm" />}
                <span 
                  className={`text-2xl font-golos font-medium px-6 py-3 text-center relative z-10 ${
                    item.light ? 'text-white' : 'text-white'
                  }`}
                  style={{ 
                    textShadow: item.light 
                      ? '0 2px 4px rgba(0,0,0,0.8), 0 -2px 4px rgba(0,0,0,0.8), 2px 0 4px rgba(0,0,0,0.8), -2px 0 4px rgba(0,0,0,0.8)'
                      : '0 2px 4px rgba(0,0,0,0.8)'
                  }}
                >
                  Пример текста на фоне
                </span>
                <span className={`absolute top-4 left-4 px-3 py-1 rounded text-xs font-medium ${item.light ? 'bg-black/60 text-white' : 'bg-black/60 text-white'}`}>
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Разрешение и кегль</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 bg-white rounded-2xl border-2 border-green-200 shadow-sm">
              <span className="text-green-600 text-sm font-medium uppercase tracking-wider">Full HD (1080p)</span>
              <p className="font-wix text-5xl font-bold mt-4 mb-2">24–26px</p>
              <p className="text-gray-600">Стандартное разрешение для соцсетей и веба</p>
              <span className="inline-block mt-4 px-3 py-1 bg-gray-100 rounded text-sm font-mono">1920×1080</span>
            </div>

            <div className="p-8 bg-white rounded-2xl border-2 border-gray-200 shadow-sm">
              <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">4K (Ultra HD)</span>
              <p className="font-wix text-5xl font-bold mt-4 mb-2">28px</p>
              <p className="text-gray-600">Увеличенный кегль для больших экранов</p>
              <span className="inline-block mt-4 px-3 py-1 bg-gray-100 rounded text-sm font-mono">3840×2160</span>
            </div>
          </div>

          <div className="mt-8 p-6 bg-red-50 rounded-2xl border-l-4 border-red-500 max-w-4xl mx-auto">
            <p className="text-red-600 font-medium mb-2">Критическое ограничение</p>
            <p className="text-gray-700">
              Никаких кеглей ниже 20px. При сжатии H.264/H.265 мелкий текст размывается 
              и становится нечитаемым.
            </p>
          </div>
        </div>
      </section>

      {/* Forbidden */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Запрещено в субтитрах</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '𝘐', title: 'Курсив', desc: 'Снижает читаемость при быстром просмотре' },
              { icon: 'L', title: 'Light / Thin', desc: 'Теряются при видеосжатии и на маленьких экранах' },
              { icon: 'S', title: 'Кегль <20px', desc: 'Нечитаем на мобильных устройствах' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-red-50 rounded-2xl border-2 border-red-200 text-center"
              >
                <span className="text-5xl text-red-400 mb-4 block">{item.icon}</span>
                <h3 className="font-wix text-xl font-bold text-red-600 mb-2">{item.title}</h3>
                <p className="text-red-700 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function InfographicsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-gradient-to-br from-[#28a745] to-[#1e7e34] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-white/70 text-sm uppercase tracking-wider">Канал</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold mt-4 mb-6">Инфографика</h1>
            <p className="text-xl text-white/80">Типографика как архитектура</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Иерархия как архитектура</h2>
            <p className="text-gray-600">Три уровня типографики в данных</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { size: '32–56px', label: 'Главные цифры', desc: 'Bold, акцентный цвет. Мгновенное считывание значения.' },
              { size: '12–14px', label: 'Подписи', desc: 'Regular, контрастный серый. Контекст без конкуренции.' },
              { size: '10–12px', label: 'Легенда', desc: 'Regular, приглушённый. Информация второго плана.' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gray-50 rounded-2xl"
              >
                <p className="font-golos text-5xl font-bold text-[#28a745] mb-4">{item.size}</p>
                <h3 className="font-wix text-xl font-bold mb-3">{item.label}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Chart */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-10 shadow-sm"
          >
            <h3 className="font-golos text-xl font-semibold mb-8 pb-4 border-b">Динамика продаж по кварталам</h3>
            
            <div className="flex items-end justify-around h-64 mb-8">
              {[
                { value: 45, label: 'Q1' },
                { value: 68, label: 'Q2' },
                { value: 32, label: 'Q3' },
                { value: 89, label: 'Q4' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <span className="font-golos text-2xl font-bold text-[#28a745] mb-2">{item.value}</span>
                  <div 
                    className="w-16 bg-[#28a745] rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${item.value * 2}px` }}
                  />
                  <span className="text-gray-500 text-sm mt-3">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-6 pt-4 border-t">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#28a745] rounded-full" />
                <span className="font-golos text-xs text-gray-500">Продажи в млн ₽</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Forbidden */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Запрещено в инфографике</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Курсив', sample: 'Наклонный текст', desc: 'Снижает читаемость при малых размерах' },
              { title: 'Light / Thin', sample: 'Тонкий текст', desc: 'Теряется на фоне данных' },
              { title: 'Кегль <9px', sample: 'Микроскопический', desc: 'Нечитаем даже при увеличении' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-red-50 rounded-2xl border-2 border-red-200 text-center"
              >
                <p className="text-red-600 font-medium mb-4">{item.title}</p>
                <p className="font-golos text-2xl mb-4">{item.sample}</p>
                <p className="text-red-700 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Чек-лист перед публикацией</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              'Все цифры ≥32px и Bold',
              'Только Golos Text, без смешения',
              'Нет курсива и Thin',
              'Все тексты ≥9px',
              'Легенда не конкурирует с данными',
              'Иерархия считывается за 3 секунды',
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-white rounded-xl"
              >
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
