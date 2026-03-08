import { Link } from 'react-router-dom';
import { BookOpen, Mail, ExternalLink } from 'lucide-react';

const footerLinks = {
  fonts: [
    { path: '/fonts/commissioner', label: 'Commissioner' },
    { path: '/fonts/golos', label: 'Golos Text' },
    { path: '/fonts/manrope', label: 'Manrope' },
    { path: '/fonts/wix', label: 'Wix Madefor' },
  ],
  systems: [
    { path: '/systems/a', label: 'Система А' },
    { path: '/systems/b', label: 'Система Б' },
  ],
  channels: [
    { path: '/channels/website', label: 'Сайт' },
    { path: '/channels/vk', label: 'ВКонтакте' },
    { path: '/channels/subtitles', label: 'Субтитры' },
    { path: '/channels/infographics', label: 'Инфографика' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#ff6b35] to-[#d4a373] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">М</span>
              </div>
              <span className="font-wix font-bold text-xl">МДЖ Брендбук</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Типографические стандарты для всех каналов коммуникации. 
              9 шрифтов, 2 системы, чёткие правила.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <BookOpen className="w-4 h-4" />
              <span>Версия 1.0</span>
            </div>
          </div>

          {/* Fonts */}
          <div>
            <h3 className="font-wix font-bold text-lg mb-6">Шрифты</h3>
            <ul className="space-y-3">
              {footerLinks.fonts.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#ff6b35] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/fonts"
                  className="text-[#ff6b35] hover:text-white transition-colors text-sm flex items-center gap-1"
                >
                  Все шрифты <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Systems */}
          <div>
            <h3 className="font-wix font-bold text-lg mb-6">Системы</h3>
            <ul className="space-y-3">
              {footerLinks.systems.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#ff6b35] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-wix font-bold text-lg mb-6 mt-8">Каналы</h3>
            <ul className="space-y-3">
              {footerLinks.channels.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#ff6b35] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-wix font-bold text-lg mb-6">Быстрые ссылки</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/forbidden"
                  className="text-gray-400 hover:text-[#ff6b35] transition-colors text-sm"
                >
                  Запрещённые шрифты
                </Link>
              </li>
              <li>
                <Link
                  to="/guide"
                  className="text-gray-400 hover:text-[#ff6b35] transition-colors text-sm"
                >
                  Быстрый справочник
                </Link>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-white/5 rounded-xl">
              <p className="text-sm text-gray-400 mb-3">
                Нашли ошибку или есть вопросы?
              </p>
              <a
                href="mailto:design@mdj.ru"
                className="inline-flex items-center gap-2 text-[#ff6b35] hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                design@mdj.ru
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 МДЖ Мебель. Все права защищены.
          </p>
          <p className="text-gray-500 text-sm">
            Брендбук типографики
          </p>
        </div>
      </div>
    </footer>
  );
}
