
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Languages } from 'lucide-react';

const LanguageToggle: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="group relative flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-colors backdrop-blur-md text-gray-900 dark:text-white"
      aria-label="Switch Language"
    >
      <Languages size={18} />
      <span className="font-mono text-xs font-bold w-6 text-center">
        <motion.span
            key={language}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="block"
        >
            {language === 'en' ? 'EN' : '中'}
        </motion.span>
      </span>
    </button>
  );
};

export default LanguageToggle;
