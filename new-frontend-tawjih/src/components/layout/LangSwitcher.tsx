// @ts-nocheck
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LangSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇲🇦' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
    
    // Update HTML attributes for RTL support
    if (langCode === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
      document.body.classList.add('font-arabic');
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = langCode;
      document.body.classList.remove('font-arabic');
    }
    
    // Reload to apply RTL styles properly
    window.location.reload();
  };

  return (
    <div className="relative group">
      <button className="flex items-center space-x-2 p-2 rounded-xl hover:bg-orange-100 hover:text-orange-600 transition-all duration-200 active:scale-95">
        <Globe className="h-4 w-4 text-gray-600" />
        <span className="text-lg">{currentLanguage.flag}</span>
        <span className="hidden sm:block text-xs font-medium text-gray-600">{currentLanguage.code.toUpperCase()}</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
        <div className="py-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`flex items-center w-full px-4 py-3 text-sm hover:bg-orange-50 transition-colors ${
                i18n.language === lang.code ? 'bg-orange-50 text-orange-700 font-medium border-r-2 border-orange-500' : 'text-gray-700'
              }`}
            >
              <span className="text-lg mr-3">{lang.flag}</span>
              <div className="flex-1 text-left">
                <p className="font-medium">{lang.name}</p>
                <p className="text-xs text-gray-500">{lang.code.toUpperCase()}</p>
              </div>
              {i18n.language === lang.code && (
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LangSwitcher;