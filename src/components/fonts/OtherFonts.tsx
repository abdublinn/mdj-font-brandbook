import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';


const fontComponents: Record<string, React.FC> = {
  nunito: NunitoPage,
  ptserif: PTSerifPage,
  rubik: RubikPage,
  bitter: BitterPage,
  lora: LoraPage,
};

function NunitoPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[#fff8f0] to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#6b5d4d] font-medium text-sm uppercase tracking-wider">Sans Serif</span>
            <h1 className="font-nunito text-6xl md:text-7xl font-bold mt-4 mb-6">Nunito</h1>
            <p className="text-xl text-gray-600 mb-4 max-w-md">
              Округлый и дружелюбный sans-serif
            </p>
            <p className="text-gray-500 mb-8">Vernon Adams · 2 веса (400, 700)</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Округлые формы</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Дружелюбный</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">UI-фокус</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />Применять
              </h3>
              <div className="space-y-4">
                {['UI-элементы', 'Кнопки и навигация', 'Дружелюбные интерфейсы'].map((item) => (
                  <div key={item} className="p-5 bg-green-50 rounded-xl">
                    <h4 className="font-medium text-green-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />Не применять
              </h3>
              <div className="space-y-4">
                {['Заголовки (недостаточно выразительность)', 'Премиальный контекст', 'Сложная типографика'].map((item) => (
                  <div key={item} className="p-5 bg-red-50 rounded-xl">
                    <h4 className="font-medium text-red-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Navigation prev="wix" next="ptserif" />
    </div>
  );
}

function PTSerifPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[#f5f2eb] to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#2c241b] font-medium text-sm uppercase tracking-wider">Serif · Антиква</span>
            <h1 className="font-ptserif text-6xl md:text-7xl font-bold mt-4 mb-6">PT Serif</h1>
            <p className="text-xl text-gray-600 mb-4 max-w-md">
              Традиционная антиква с отличной кириллицей
            </p>
            <p className="text-gray-500 mb-8">Паратайп · 2 веса (400, 700) · Протестирована в «Правде»</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Классическая антиква</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Отличная кириллица</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Для длинных текстов</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />Применять
              </h3>
              <div className="space-y-4">
                {['Длинные тексты (статьи, блоги)', 'Премиальный контекст', 'Классический дизайн', 'Печатные материалы'].map((item) => (
                  <div key={item} className="p-5 bg-green-50 rounded-xl">
                    <h4 className="font-medium text-green-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />Не применять
              </h3>
              <div className="space-y-4">
                {['UI-элементы', 'Мелкие подписи на экране', 'Современные интерфейсы'].map((item) => (
                  <div key={item} className="p-5 bg-red-50 rounded-xl">
                    <h4 className="font-medium text-red-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Navigation prev="nunito" next="rubik" />
    </div>
  );
}

function RubikPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[#f3f0f7] to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#764ba2] font-medium text-sm uppercase tracking-wider">Sans Serif · Геометрический</span>
            <h1 className="font-rubik text-6xl md:text-7xl font-bold mt-4 mb-6">Rubik</h1>
            <p className="text-xl text-gray-600 mb-4 max-w-md">
              Геометрический гротеск с характером
            </p>
            <p className="text-gray-500 mb-8">Hubert & Fischer · 2 веса (400, 700)</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Геометрические формы</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Современный</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Узнаваемый</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />Применять
              </h3>
              <div className="space-y-4">
                {['Заголовки', 'Современные интерфейсы', 'Брендинг с характером'].map((item) => (
                  <div key={item} className="p-5 bg-green-50 rounded-xl">
                    <h4 className="font-medium text-green-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />Не применять
              </h3>
              <div className="space-y-4">
                {['Длинные тексты', 'Мелкий кегль', 'Традиционный контекст'].map((item) => (
                  <div key={item} className="p-5 bg-red-50 rounded-xl">
                    <h4 className="font-medium text-red-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Navigation prev="ptserif" next="bitter" />
    </div>
  );
}

function BitterPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[#f5f7f9] to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#4a5568] font-medium text-sm uppercase tracking-wider">Serif · Slab Serif</span>
            <h1 className="font-bitter text-6xl md:text-7xl font-bold mt-4 mb-6">Bitter</h1>
            <p className="text-xl text-gray-600 mb-4 max-w-md">
              Современная slab-serif для экранов
            </p>
            <p className="text-gray-500 mb-8">Sol Matas · 2 веса (400, 700)</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Slab-serif</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Современная</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Для экранов</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />Применять
              </h3>
              <div className="space-y-4">
                {['Заголовки', 'Короткие тексты', 'Современный дизайн', 'Экранное чтение'].map((item) => (
                  <div key={item} className="p-5 bg-green-50 rounded-xl">
                    <h4 className="font-medium text-green-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />Не применять
              </h3>
              <div className="space-y-4">
                {['Длинные тексты', 'Традиционный контекст', 'Мелкие подписи'].map((item) => (
                  <div key={item} className="p-5 bg-red-50 rounded-xl">
                    <h4 className="font-medium text-red-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Navigation prev="rubik" next="lora" />
    </div>
  );
}

function LoraPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[#f8f8fc] to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#667eea] font-medium text-sm uppercase tracking-wider">Serif · Современная антиква</span>
            <h1 className="font-lora text-6xl md:text-7xl font-bold mt-4 mb-6">Lora</h1>
            <p className="text-xl text-gray-600 mb-4 max-w-md">
              Современная антиква с каллиграфическими элементами
            </p>
            <p className="text-gray-500 mb-8">Cyreal · 2 веса (400, 700)</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Современная антиква</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Элегантная</span>
              <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm">Женственный стиль</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-green-600">
                <Check className="w-6 h-6" />Применять
              </h3>
              <div className="space-y-4">
                {['Длинные тексты', 'Блоги и статьи', 'Элегантный дизайн', 'Премиальный контекст'].map((item) => (
                  <div key={item} className="p-5 bg-green-50 rounded-xl">
                    <h4 className="font-medium text-green-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-wix text-2xl font-bold mb-6 flex items-center gap-3 text-red-600">
                <X className="w-6 h-6" />Не применять
              </h3>
              <div className="space-y-4">
                {['UI-элементы', 'Технические тексты', 'Мужской контекст'].map((item) => (
                  <div key={item} className="p-5 bg-red-50 rounded-xl">
                    <h4 className="font-medium text-red-900">{item}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Navigation prev="bitter" next="commissioner" last />
    </div>
  );
}

function Navigation({ prev, next, last }: { prev: string; next: string; last?: boolean }) {
  return (
    <section className="py-12 bg-white border-t">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link 
            to={`/fonts/${prev}`} 
            className="text-gray-600 hover:text-[#1a1a1a] transition-colors flex items-center gap-2"
          >
            ← {prev.charAt(0).toUpperCase() + prev.slice(1)}
          </Link>
          {!last && (
            <Link 
              to={`/fonts/${next}`} 
              className="text-[#1a1a1a] hover:text-[#ff6b35] transition-colors flex items-center gap-2"
            >
              Следующий: {next.charAt(0).toUpperCase() + next.slice(1)} <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default function OtherFonts() {
  const { id } = useParams<{ id: string }>();
  const PageComponent = id && fontComponents[id];
  
  if (!PageComponent) {
    return <div>Шрифт не найден</div>;
  }
  
  return <PageComponent />;
}
