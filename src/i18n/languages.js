// RAVON supported language registry. Codes follow BCP 47 language tags.
export const supportedLanguages = [
  { code: 'tg', name: 'Тоҷикӣ', nativeName: 'Тоҷикӣ', region: 'Tajikistan', dir: 'ltr' },
  { code: 'en', name: 'English', nativeName: 'English', region: 'International', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', region: 'Russia', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', region: 'China', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', region: 'India', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', region: 'Spain and Latin America', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', region: 'Arabic-speaking countries', dir: 'rtl' },
  { code: 'fr', name: 'French', nativeName: 'Français', region: 'France and Francophone countries', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', region: 'Germany', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', region: 'Portugal and Brazil', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', region: 'Japan', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', region: 'South Korea', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', region: 'Türkiye', dir: 'ltr' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', region: 'Italy', dir: 'ltr' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', region: 'Netherlands', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', region: 'Indonesia', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', region: 'Pakistan', dir: 'rtl' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', region: 'Bangladesh', dir: 'ltr' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', region: 'Iran', dir: 'rtl' },
  { code: 'uz', name: 'Uzbek', nativeName: 'O‘zbekcha', region: 'Uzbekistan', dir: 'ltr' },
  { code: 'kk', name: 'Kazakh', nativeName: 'Қазақша', region: 'Kazakhstan', dir: 'ltr' },
  { code: 'ky', name: 'Kyrgyz', nativeName: 'Кыргызча', region: 'Kyrgyzstan', dir: 'ltr' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', region: 'Ukraine', dir: 'ltr' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', region: 'Poland', dir: 'ltr' },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', region: 'East Africa', dir: 'ltr' }
];

export const defaultLanguage = 'tg';
export const languageStorageKey = 'ravon-language';

export function getLanguage(code) {
  return supportedLanguages.find((language) => language.code === code)
    ?? supportedLanguages.find((language) => language.code === defaultLanguage);
}
