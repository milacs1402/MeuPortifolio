import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem('portfolio-language');
    return savedLanguage === 'en' ? 'en' : 'pt';
  } catch (error) {
    console.warn('Could not read the saved portfolio language.', error);
    return 'pt';
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';

    try {
      window.localStorage.setItem('portfolio-language', language);
    } catch (error) {
      console.warn('Could not save the selected portfolio language.', error);
    }
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: translations[language],
  }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// The provider and its hook share the same context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider.');
  }

  return context;
}
