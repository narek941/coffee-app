import { useTranslation as useI18nTranslation } from 'react-i18next';

export const useTranslation = () => {
  const { t, i18n } = useI18nTranslation();

  const changeLanguage = (lang: 'ru' | 'en' | 'hy') => {
    i18n.changeLanguage(lang);
  };

  const currentLanguage = i18n.language as 'ru' | 'en' | 'hy';

  return {
    t,
    changeLanguage,
    currentLanguage,
  };
};

