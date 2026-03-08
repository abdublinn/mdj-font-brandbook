import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { path: '/', label: 'Главная' },
  { 
    path: '/fonts', 
    label: 'Шрифты',
    children: [
      { path: '/fonts/commissioner', label: 'Commissioner' },
      { path: '/fonts/golos', label: 'Golos Text' },
      { path: '/fonts/manrope', label: 'Manrope' },
      { path: '/fonts/wix', label: 'Wix Madefor' },
      { path: '/fonts/nunito', label: 'Nunito' },
      { path: '/fonts/ptserif', label: 'PT Serif' },
      { path: '/fonts/rubik', label: 'Rubik' },
      { path: '/fonts/bitter', label: 'Bitter' },
      { path: '/fonts/lora', label: 'Lora' },
    ]
  },
  { 
    path: '/systems', 
    label: 'Системы',
    children: [
      { path: '/systems/a', label: 'Система А' },
      { path: '/systems/b', label: 'Система Б' },
    ]
  },
  { 
    path: '/channels', 
    label: 'Каналы',
    children: [
      { path: '/channels/website', label: 'Сайт' },
      { path: '/channels/vk', label: 'ВКонтакте' },
      { path: '/channels/subtitles', label: 'Субтитры' },
      { path: '/channels/infographics', label: 'Инфографика' },
    ]
  },
  { path: '/forbidden', label: 'Запреты' },
  { path: '/guide', label: 'Справочник' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (item: typeof navItems[0]) => {
    if (item.children) {
      return item.children.some(child => location.pathname === child.path);
    }
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1a1a1a] to-[#ff6b35] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">М</span>
            </div>
            <span className="font-wix font-bold text-xl hidden sm:block">МДЖ Брендбук</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.path} className="relative group">
                {item.children ? (
                  <div className="relative">
                    <button
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isParentActive(item) || isActive(item.path)
                          ? 'text-[#ff6b35] bg-orange-50'
                          : 'text-gray-700 hover:text-[#ff6b35] hover:bg-gray-50'
                      }`}
                      onMouseEnter={() => setExpandedItem(item.path)}
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {expandedItem === item.path && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                          onMouseLeave={() => setExpandedItem(null)}
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className={`block px-4 py-3 text-sm transition-colors ${
                                isActive(child.path)
                                  ? 'bg-orange-50 text-[#ff6b35] font-medium'
                                  : 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6b35]'
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? 'text-[#ff6b35] bg-orange-50'
                        : 'text-gray-700 hover:text-[#ff6b35] hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <div key={item.path}>
                  {item.children ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-left font-medium"
                        onClick={() => setExpandedItem(expandedItem === item.path ? null : item.path)}
                      >
                        {item.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${expandedItem === item.path ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {expandedItem === item.path && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-4 space-y-1"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                className={`block px-4 py-2 rounded-lg text-sm ${
                                  isActive(child.path)
                                    ? 'text-[#ff6b35] bg-orange-50'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                                onClick={() => setIsOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`block px-4 py-3 rounded-lg font-medium ${
                        isActive(item.path)
                          ? 'text-[#ff6b35] bg-orange-50'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
