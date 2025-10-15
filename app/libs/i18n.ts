import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '../../public/locales/en/translation.json';
import es from '../../public/locales/es/translation.json';
import ro from '../../public/locales/ro/translation.json';
import de from '../../public/locales/de/translation.json';
import fr from '../../public/locales/fr/translation.json';
import jp from '../../public/locales/jp/translation.json';
import kr from '../../public/locales/kr/translation.json';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            es: { translation: es },
            ro: { translation: ro },
            de: { translation: de },
            fr: { translation: fr },
            jp: { translation: jp },
            kr: { translation: kr },
        },
        fallbackLng: 'en',
        supportedLngs: ['en', 'es', 'ro', 'de', 'fr', 'jp', 'kr'],
        // supportedLngs: ['en'],
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
        },
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
