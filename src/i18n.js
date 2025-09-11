import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      welcome: "Welcome to React",
      description: "Edit src/App.jsx and save to test HMR",
      learnMore: "Learn React",
      count: "count is {{count}}",
      clickToIncrement: "Click on the Vite and React logos to learn more"
    }
  },
  zh: {
    translation: {
      welcome: "欢迎使用 React",
      description: "编辑 src/App.jsx 并保存以测试 HMR",
      learnMore: "学习 React",
      count: "计数是 {{count}}",
      clickToIncrement: "点击 Vite 和 React 标志了解更多"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: true,

    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;
