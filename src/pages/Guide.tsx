import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Type, Monitor, MessageCircle, Video, BarChart3, Copy, Check } from 'lucide-react';

interface GuideItem {
  [key: string]: string | boolean;
}

interface GuideSection {
  title: string;
  icon: React.ElementType;
  items: GuideItem[];
}

const quickData: Record<string, GuideSection> = {
  fonts: {
    title: 'Шрифты',
    icon: Type,
    items: [
      { name: 'Golos Text', use: 'Основной текст', size: '16–18px', system: 'А' },
      { name: 'Wix Madefor', use: 'Заголовки', size: '32–72px', system: 'А' },
      { name: 'Commissioner', use: 'Акценты', size: '24–120px', system: 'Б' },
      { name: 'PT Serif', use: 'Длинные тексты', size: '16–24px', system: 'Б' },
      { name: 'Manrope', use: 'UI-элементы', size: '14–32px', alt: 'Альтернатива Golos' },
    ]
  },
  website: {
    title: 'Сайт',
    icon: Monitor,
    items: [
      { element: 'H1', font: 'Wix Madefor Bold', size: '48px (32px моб)', lineHeight: '1.1' },
      { element: 'H2', font: 'Wix Madefor SemiBold', size: '32px (24px моб)', lineHeight: '1.2' },
      { element: 'H3', font: 'Golos SemiBold', size: '22px (18px моб)', lineHeight: '1.3' },
      { element: 'Body', font: 'Golos Regular', size: '16px (15px моб)', lineHeight: '1.6' },
      { element: 'Кнопка', font: 'Golos Medium', size: '14–16px', note: 'Не Regular!' },
    ]
  },
  vk: {
    title: 'ВКонтакте',
    icon: MessageCircle,
    items: [
      { format: 'Баннер', size: '1200×628', headline: '40–80px', font: 'Wix Madefor' },
      { format: 'Квадрат', size: '1080×1080', headline: '48–72px', font: 'Commissioner' },
      { format: 'Портрет', size: '1080×1350', headline: '56–80px', font: 'Commissioner' },
      { format: 'Stories', size: '1080×1920', headline: '56–72px', font: 'Commissioner' },
      { note: 'Минимум 18px для текста поверх фото', important: 'true' },
    ]
  },
  subtitles: {
    title: 'Субтитры',
    icon: Video,
    items: [
      { resolution: 'Full HD', size: '24–26px', font: 'Golos Medium' },
      { resolution: '4K', size: '28px', font: 'Golos Medium' },
      { note: 'Минимум 20px — никогда меньше', important: 'true' },
      { note: 'Контур 2px для читаемости', important: 'true' },
      { note: 'Без курсива и Light', important: 'true' },
    ]
  },
  infographics: {
    title: 'Инфографика',
    icon: BarChart3,
    items: [
      { element: 'Главные цифры', size: '32–56px', style: 'Bold, акцентный цвет' },
      { element: 'Подписи', size: '12–14px', style: 'Regular, серый' },
      { element: 'Легенда', size: '10–12px', style: 'Regular, приглушённый' },
      { note: 'Только Golos Text, без смешения', important: 'true' },
      { note: 'Иерархия за 3 секунды', important: 'true' },
    ]
  },
};

export default function Guide() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('fonts');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const filteredData = searchQuery 
    ? Object.entries(quickData).reduce((acc, [key, section]) => {
        const filteredItems = section.items.filter((item) => 
          Object.values(item).some(val => 
            String(val).toLowerCase().includes(searchQuery.toLowerCase())
          )
        );
        if (filteredItems.length) {
          acc[key] = { ...section, items: filteredItems };
        }
        return acc;
      }, {} as Record<string, GuideSection>)
    : quickData;

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-[#ff6b35] font-medium text-sm uppercase tracking-wider">Быстрый доступ</span>
            <h1 className="font-wix text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
              Справочник
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
              Все ключевые правила, размеры и рекомендации в одном месте
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск по справочнику..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff6b35] transition-colors"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      {!searchQuery && (
        <section className="py-6 bg-white border-b sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap gap-2">
              {Object.entries(quickData).map(([key, section]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === key
                      ? 'bg-[#1a1a1a] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <section.icon className="w-4 h-4" />
                  {section.title}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {searchQuery ? (
            // Search Results
            Object.entries(filteredData).map(([key, section]) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
              >
                <div className="flex items-center gap-3 mb-6">
                  <section.icon className="w-6 h-6 text-[#ff6b35]" />
                  <h2 className="font-wix text-2xl font-bold">{section.title}</h2>
                </div>
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <DataTable items={section.items} onCopy={handleCopy} copiedItem={copiedItem} />
                </div>
              </motion.div>
            ))
          ) : (
            // Tab Content
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <DataTable 
                  items={quickData[activeTab].items} 
                  onCopy={handleCopy} 
                  copiedItem={copiedItem} 
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Quick Reference Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-wix text-3xl font-bold mb-4">Быстрые ссылки</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { path: '/fonts/golos', label: 'Golos Text', desc: 'Основной текст' },
              { path: '/fonts/wix', label: 'Wix Madefor', desc: 'Заголовки' },
              { path: '/fonts/commissioner', label: 'Commissioner', desc: 'Акценты' },
              { path: '/systems/a', label: 'Система А', desc: 'Сайт и цифра' },
              { path: '/channels/website', label: 'Сайт', desc: 'Типографика веба' },
              { path: '/channels/vk', label: 'ВКонтакте', desc: 'Соцсети' },
              { path: '/forbidden', label: 'Запреты', desc: 'Чего избегать' },
              { path: '/guide', label: 'Справочник', desc: 'Вы здесь' },
            ].map((link, index) => (
              <motion.a
                key={link.path}
                href={link.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 bg-gray-50 rounded-xl hover:bg-[#ff6b35] hover:text-white transition-all group"
              >
                <p className="font-medium mb-1">{link.label}</p>
                <p className="text-sm text-gray-500 group-hover:text-white/70">{link.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function DataTable({ 
  items, 
  onCopy, 
  copiedItem 
}: { 
  items: GuideItem[]; 
  onCopy: (text: string, id: string) => void;
  copiedItem: string | null;
}) {
  if (!items.length) {
    return (
      <div className="p-12 text-center text-gray-500">
        Ничего не найдено
      </div>
    );
  }

  return (
    <div className="divide-y">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`p-6 hover:bg-gray-50 transition-colors ${item.important === 'true' ? 'bg-red-50 hover:bg-red-100' : ''}`}
        >
          <div className="flex flex-wrap items-center gap-4">
            {Object.entries(item).map(([key, value]) => {
              if (key === 'important') return null;
              return (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-gray-400 text-xs uppercase tracking-wider">{key}</span>
                  <span className={`font-medium ${item.important === 'true' && key === 'note' ? 'text-red-600' : ''}`}>
                    {String(value)}
                  </span>
                </div>
              );
            })}
            
            {/* Copy button for sizes */}
            {item.size && (
              <button
                onClick={() => onCopy(String(item.size), `size-${index}`)}
                className="ml-auto p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {copiedItem === `size-${index}` ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
