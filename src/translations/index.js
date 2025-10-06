// Translation System
import { ar } from './ar';
import { en } from './en';

export const translations = {
  ar,
  en
};

export const getTranslation = (language, key) => {
  const keys = key.split('.');
  let translation = translations[language];
  
  for (const k of keys) {
    if (translation && translation[k]) {
      translation = translation[k];
    } else {
      return key; // Return key if translation not found
    }
  }
  
  return translation;
};

export const getCurrentLanguage = () => {
  return localStorage.getItem('language') || 'ar';
};

export const setLanguage = (language) => {
  localStorage.setItem('language', language);
  return language;
};
