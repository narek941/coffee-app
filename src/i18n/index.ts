import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import ru from './translations/ru.json';
import en from './translations/en.json';
import hy from './translations/hy.json';

const resources = {
  ru: { translation: ru },
  en: { translation: en },
  hy: { translation: hy },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: (Localization.locale && Localization.locale.split('-')[0]) || 'ru', // Default to Russian
    fallbackLng: 'ru',
    compatibilityJSON: 'v3',
    interpolation: {
      escapeValue: false, // React already escapes
    },
  });

export default i18n;

