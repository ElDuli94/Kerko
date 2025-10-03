import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';

// Types
interface TranslationState {
  currentLanguage: string;
  translations: { [key: string]: { [key: string]: string } };
  isTranslating: boolean;
  translationProgress: number;
  supportedLanguages: Language[];
  autoTranslate: boolean;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

type TranslationAction =
  | { type: 'SET_LANGUAGE'; payload: string }
  | { type: 'SET_TRANSLATIONS'; payload: { [key: string]: { [key: string]: string } } }
  | { type: 'SET_TRANSLATING'; payload: boolean }
  | { type: 'SET_PROGRESS'; payload: number }
  | { type: 'SET_AUTO_TRANSLATE'; payload: boolean }
  | { type: 'ADD_TRANSLATION'; payload: { key: string; language: string; translation: string } };

const supportedLanguages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'sr', name: 'Serbian', nativeName: 'Srpski', flag: '🇷🇸' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', flag: '🇭🇷' },
  { code: 'bs', name: 'Bosnian', nativeName: 'Bosanski', flag: '🇧🇦' },
  { code: 'sq', name: 'Albanian', nativeName: 'Shqip', flag: '🇦🇱' },
  { code: 'mk', name: 'Macedonian', nativeName: 'Македонски', flag: '🇲🇰' },
];

const initialState: TranslationState = {
  currentLanguage: 'en',
  translations: {},
  isTranslating: false,
  translationProgress: 0,
  supportedLanguages,
  autoTranslate: true,
};

const translationReducer = (state: TranslationState, action: TranslationAction): TranslationState => {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, currentLanguage: action.payload };
    case 'SET_TRANSLATIONS':
      return { ...state, translations: action.payload };
    case 'SET_TRANSLATING':
      return { ...state, isTranslating: action.payload };
    case 'SET_PROGRESS':
      return { ...state, translationProgress: action.payload };
    case 'SET_AUTO_TRANSLATE':
      return { ...state, autoTranslate: action.payload };
    case 'ADD_TRANSLATION':
      return {
        ...state,
        translations: {
          ...state.translations,
          [action.payload.language]: {
            ...state.translations[action.payload.language],
            [action.payload.key]: action.payload.translation,
          },
        },
      };
    default:
      return state;
  }
};

const TranslationContext = createContext<
  (TranslationState & {
    setLanguage: (language: string) => void;
    translate: (key: string, fallback?: string) => string;
    translatePage: () => Promise<void>;
    setAutoTranslate: (enabled: boolean) => void;
    getCurrentLanguage: () => Language;
  }) | undefined
>(undefined);

export const TranslationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(translationReducer, initialState);

  // Load saved language and translations from localStorage
  useEffect(() => {
    const savedLanguage = localStorage.getItem('kerko-language');
    const savedTranslations = localStorage.getItem('kerko-translations');
    
    if (savedLanguage) {
      dispatch({ type: 'SET_LANGUAGE', payload: savedLanguage });
    }
    
    if (savedTranslations) {
      try {
        dispatch({ type: 'SET_TRANSLATIONS', payload: JSON.parse(savedTranslations) });
      } catch (error) {
        console.error('Error loading translations:', error);
      }
    }
  }, []);

  // Save language and translations to localStorage
  useEffect(() => {
    localStorage.setItem('kerko-language', state.currentLanguage);
    localStorage.setItem('kerko-translations', JSON.stringify(state.translations));
  }, [state.currentLanguage, state.translations]);

  const setLanguage = (language: string) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  };

  const translate = (key: string, fallback?: string): string => {
    if (state.currentLanguage === 'en') {
      return fallback || key;
    }

    const translation = state.translations[state.currentLanguage]?.[key];
    return translation || fallback || key;
  };

  const translatePage = async () => {
    if (state.currentLanguage === 'en' || !state.autoTranslate) {
      return;
    }

    dispatch({ type: 'SET_TRANSLATING', payload: true });
    dispatch({ type: 'SET_PROGRESS', payload: 0 });

    try {
      // Get all text elements that need translation
      const textElements = document.querySelectorAll('[data-translate]');
      const totalElements = textElements.length;
      
      if (totalElements === 0) {
        dispatch({ type: 'SET_TRANSLATING', payload: false });
        return;
      }

      // Simulate AI translation for each element
      for (let i = 0; i < textElements.length; i++) {
        const element = textElements[i] as HTMLElement;
        const originalText = element.getAttribute('data-translate') || element.textContent || '';
        
        if (originalText.trim()) {
          // Simulate AI translation API call
          await new Promise(resolve => setTimeout(resolve, 100));
          
          const translatedText = await simulateAITranslation(originalText, state.currentLanguage);
          
          // Update the element
          element.textContent = translatedText;
          
          // Store translation for future use
          dispatch({
            type: 'ADD_TRANSLATION',
            payload: {
              key: originalText,
              language: state.currentLanguage,
              translation: translatedText,
            },
          });
        }
        
        // Update progress
        const progress = Math.round(((i + 1) / totalElements) * 100);
        dispatch({ type: 'SET_PROGRESS', payload: progress });
      }
    } catch (error) {
      console.error('Translation error:', error);
    } finally {
      dispatch({ type: 'SET_TRANSLATING', payload: false });
    }
  };

  const setAutoTranslate = (enabled: boolean) => {
    dispatch({ type: 'SET_AUTO_TRANSLATE', payload: enabled });
  };

  const getCurrentLanguage = (): Language => {
    return state.supportedLanguages.find(lang => lang.code === state.currentLanguage) || supportedLanguages[0];
  };

  const value = {
    ...state,
    setLanguage,
    translate,
    translatePage,
    setAutoTranslate,
    getCurrentLanguage,
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

// Simulate AI translation (in a real app, this would call an AI translation service)
const simulateAITranslation = async (text: string, targetLanguage: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // Mock translations for demonstration
  const mockTranslations: { [key: string]: { [key: string]: string } } = {
    sr: {
      'Welcome to Kerko': 'Добродошли у Керко',
      'The Balkans\' Leading Marketplace': 'Водећа тржишна платформа на Балкану',
      'Buy, sell, and find everything you need': 'Купујте, продајте и пронађите све што вам треба',
      'Cars': 'Аутомобили',
      'Real Estate': 'Некретнине',
      'Jobs': 'Послови',
      'Marketplace': 'Тржиште',
      'Motorcycles': 'Мотоцикли',
      'Boats': 'Чамаци',
      'Search': 'Претрага',
      'Login': 'Пријава',
      'Register': 'Регистрација',
      'My Ads': 'Мои огласи',
      'Favorites': 'Омиљени',
      'Messages': 'Поруке',
      'Profile': 'Профил',
      'Help': 'Помоћ',
      'About': 'О нама',
      'Contact': 'Контакт',
      'Privacy Policy': 'Политика приватности',
      'Terms of Service': 'Услови коришћења',
      'Featured Listings': 'Истакнути огласи',
      'Popular Cars': 'Популарни аутомобили',
      'Premium Properties': 'Премијум некретнине',
      'Latest Jobs': 'Најновији послови',
      'Community Activity': 'Активност заједнице',
      'Why Choose Kerko?': 'Зашто изабрати Керко?',
      'Safe & Secure': 'Сигурно и безбедно',
      'Local & Regional': 'Локално и регионално',
      'Fast & Easy': 'Брзо и лако',
      'Browse Categories': 'Прегледај категорије',
      'Kerko by the Numbers': 'Керко у бројевима',
      'Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.': 'Придружите се хиљадама корисника широм Балкана који верују Керку за своје потребе куповине и продаје.',
      'Active Listings': 'Активни огласи',
      'Happy Users': 'Задовољни корисници',
      'Countries': 'Земље',
      'Monthly Views': 'Месечни прегледи',
      'Saved Items': 'Сачувани предмети',
      'Growth Rate': 'Стопа раста',
      'Market Map': 'Мапа тржишта',
      'Personalization': 'Персонализација',
      'Image Search': 'Претрага слика',
      'Analytics': 'Аналитика',
      'Market Heat Map': 'Топлотна мапа тржишта',
      'Discover market trends and activity hotspots across the Balkans.': 'Откријте трендове тржишта и жаришта активности широм Балкана.',
      'View Full Map': 'Погледај пуну мапу',
    },
    hr: {
      'Welcome to Kerko': 'Dobrodošli u Kerko',
      'The Balkans\' Leading Marketplace': 'Vodeća tržišna platforma na Balkanu',
      'Buy, sell, and find everything you need': 'Kupujte, prodajte i pronađite sve što vam treba',
      'Cars': 'Automobili',
      'Real Estate': 'Nekretnine',
      'Jobs': 'Poslovi',
      'Marketplace': 'Tržište',
      'Motorcycles': 'Motocikli',
      'Boats': 'Čamci',
      'Search': 'Pretraživanje',
      'Login': 'Prijava',
      'Register': 'Registracija',
      'My Ads': 'Moji oglasi',
      'Favorites': 'Favoriti',
      'Messages': 'Poruke',
      'Profile': 'Profil',
      'Help': 'Pomoć',
      'About': 'O nama',
      'Contact': 'Kontakt',
      'Privacy Policy': 'Pravila privatnosti',
      'Terms of Service': 'Uvjeti korištenja',
      'Featured Listings': 'Istaknuti oglasi',
      'Popular Cars': 'Popularni automobili',
      'Premium Properties': 'Premium nekretnine',
      'Latest Jobs': 'Najnoviji poslovi',
      'Community Activity': 'Aktivnost zajednice',
      'Why Choose Kerko?': 'Zašto odabrati Kerko?',
      'Safe & Secure': 'Sigurno i sigurno',
      'Local & Regional': 'Lokalno i regionalno',
      'Fast & Easy': 'Brzo i lako',
      'Browse Categories': 'Pregledaj kategorije',
      'Kerko by the Numbers': 'Kerko u brojevima',
      'Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.': 'Pridružite se tisućama korisnika diljem Balkana koji vjeruju Kerku za svoje potrebe kupnje i prodaje.',
      'Active Listings': 'Aktivni oglasi',
      'Happy Users': 'Zadovoljni korisnici',
      'Countries': 'Zemlje',
      'Monthly Views': 'Mjesečni pregledi',
      'Saved Items': 'Spremljeni predmeti',
      'Growth Rate': 'Stopa rasta',
      'Market Map': 'Mapa tržišta',
      'Personalization': 'Personalizacija',
      'Image Search': 'Pretraživanje slika',
      'Analytics': 'Analitika',
      'Market Heat Map': 'Toplinska karta tržišta',
      'Discover market trends and activity hotspots across the Balkans.': 'Otkrijte tržišne trendove i aktivne točke diljem Balkana.',
      'View Full Map': 'Pogledaj punu kartu',
    },
    bs: {
      'Welcome to Kerko': 'Dobrodošli u Kerko',
      'The Balkans\' Leading Marketplace': 'Vodeća tržišna platforma na Balkanu',
      'Buy, sell, and find everything you need': 'Kupujte, prodajte i pronađite sve što vam treba',
      'Cars': 'Automobili',
      'Real Estate': 'Nekretnine',
      'Jobs': 'Poslovi',
      'Marketplace': 'Tržište',
      'Motorcycles': 'Motocikli',
      'Boats': 'Čamci',
      'Search': 'Pretraživanje',
      'Login': 'Prijava',
      'Register': 'Registracija',
      'My Ads': 'Moji oglasi',
      'Favorites': 'Favoriti',
      'Messages': 'Poruke',
      'Profile': 'Profil',
      'Help': 'Pomoć',
      'About': 'O nama',
      'Contact': 'Kontakt',
      'Privacy Policy': 'Pravila privatnosti',
      'Terms of Service': 'Uvjeti korištenja',
      'Featured Listings': 'Istaknuti oglasi',
      'Popular Cars': 'Popularni automobili',
      'Premium Properties': 'Premium nekretnine',
      'Latest Jobs': 'Najnoviji poslovi',
      'Community Activity': 'Aktivnost zajednice',
      'Why Choose Kerko?': 'Zašto odabrati Kerko?',
      'Safe & Secure': 'Sigurno i sigurno',
      'Local & Regional': 'Lokalno i regionalno',
      'Fast & Easy': 'Brzo i lako',
      'Browse Categories': 'Pregledaj kategorije',
      'Kerko by the Numbers': 'Kerko u brojevima',
      'Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.': 'Pridružite se hiljadama korisnika širom Balkana koji vjeruju Kerku za svoje potrebe kupovine i prodaje.',
      'Active Listings': 'Aktivni oglasi',
      'Happy Users': 'Zadovoljni korisnici',
      'Countries': 'Zemlje',
      'Monthly Views': 'Mjesečni pregledi',
      'Saved Items': 'Spremljeni predmeti',
      'Growth Rate': 'Stopa rasta',
      'Market Map': 'Mapa tržišta',
      'Personalization': 'Personalizacija',
      'Image Search': 'Pretraživanje slika',
      'Analytics': 'Analitika',
      'Market Heat Map': 'Toplinska karta tržišta',
      'Discover market trends and activity hotspots across the Balkans.': 'Otkrijte tržišne trendove i aktivne točke širom Balkana.',
      'View Full Map': 'Pogledaj punu kartu',
    },
    sq: {
      'Welcome to Kerko': 'Mirë se vini në Kerko',
      'The Balkans\' Leading Marketplace': 'Platforma kryesore e tregut në Ballkan',
      'Buy, sell, and find everything you need': 'Bli, shit dhe gjej gjithçka që të duhet',
      'Cars': 'Makinat',
      'Real Estate': 'Pasuritë e paluajtshme',
      'Jobs': 'Punët',
      'Marketplace': 'Tregu',
      'Motorcycles': 'Motocikletat',
      'Boats': 'Varkat',
      'Search': 'Kërko',
      'Login': 'Hyr',
      'Register': 'Regjistrohu',
      'My Ads': 'Njoftimet e mia',
      'Favorites': 'Të preferuarat',
      'Messages': 'Mesazhet',
      'Profile': 'Profili',
      'Help': 'Ndihmë',
      'About': 'Rreth nesh',
      'Contact': 'Kontakt',
      'Privacy Policy': 'Politika e privatësisë',
      'Terms of Service': 'Kushtet e shërbimit',
      'Featured Listings': 'Njoftimet e zgjedhura',
      'Popular Cars': 'Makinat e njohura',
      'Premium Properties': 'Pasuritë premium',
      'Latest Jobs': 'Punët e fundit',
      'Community Activity': 'Aktiviteti i komunitetit',
      'Why Choose Kerko?': 'Pse të zgjidhni Kerko?',
      'Safe & Secure': 'I sigurt dhe i sigurt',
      'Local & Regional': 'Lokal dhe rajonal',
      'Fast & Easy': 'I shpejtë dhe i lehtë',
      'Browse Categories': 'Shfletoni kategoritë',
      'Kerko by the Numbers': 'Kerko në numra',
      'Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.': 'Bashkohuni me mijëra përdorues në të gjithë Ballkanin që besojnë Kerko për nevojat e tyre të blerjes dhe shitjes.',
      'Active Listings': 'Njoftimet aktive',
      'Happy Users': 'Përdorues të lumtur',
      'Countries': 'Vendet',
      'Monthly Views': 'Shikimet mujore',
      'Saved Items': 'Artikujt e ruajtur',
      'Growth Rate': 'Norma e rritjes',
      'Market Map': 'Harta e tregut',
      'Personalization': 'Personalizimi',
      'Image Search': 'Kërkimi i imazheve',
      'Analytics': 'Analitika',
      'Market Heat Map': 'Harta e nxehtësisë së tregut',
      'Discover market trends and activity hotspots across the Balkans.': 'Zbuloni trendet e tregut dhe pikat e nxehtë të aktivitetit në të gjithë Ballkanin.',
      'View Full Map': 'Shiko hartën e plotë',
    },
    mk: {
      'Welcome to Kerko': 'Добредојдовте во Керко',
      'The Balkans\' Leading Marketplace': 'Водечка пазарна платформа на Балканот',
      'Buy, sell, and find everything you need': 'Купувајте, продавајте и пронајдете сè што ви треба',
      'Cars': 'Автомобили',
      'Real Estate': 'Недвижности',
      'Jobs': 'Работни места',
      'Marketplace': 'Пазар',
      'Motorcycles': 'Мотоцикли',
      'Boats': 'Чамеци',
      'Search': 'Пребарај',
      'Login': 'Најава',
      'Register': 'Регистрација',
      'My Ads': 'Мои огласи',
      'Favorites': 'Омилени',
      'Messages': 'Пораки',
      'Profile': 'Профил',
      'Help': 'Помош',
      'About': 'За нас',
      'Contact': 'Контакт',
      'Privacy Policy': 'Политика за приватност',
      'Terms of Service': 'Услови за користење',
      'Featured Listings': 'Истакнати огласи',
      'Popular Cars': 'Популарни автомобили',
      'Premium Properties': 'Премиум недвижности',
      'Latest Jobs': 'Најнови работни места',
      'Community Activity': 'Активност на заедницата',
      'Why Choose Kerko?': 'Зошто да го изберете Керко?',
      'Safe & Secure': 'Безбедно и сигурно',
      'Local & Regional': 'Локално и регионално',
      'Fast & Easy': 'Брзо и лесно',
      'Browse Categories': 'Прегледај категории',
      'Kerko by the Numbers': 'Керко во бројки',
      'Join thousands of users across the Balkans who trust Kerko for their buying and selling needs.': 'Придружете се на илјадници корисници низ Балканот кои му веруваат на Керко за нивните потреби за купување и продавање.',
      'Active Listings': 'Активни огласи',
      'Happy Users': 'Среќни корисници',
      'Countries': 'Земји',
      'Monthly Views': 'Месечни прегледи',
      'Saved Items': 'Зачувани предмети',
      'Growth Rate': 'Стапка на раст',
      'Market Map': 'Мапа на пазарот',
      'Personalization': 'Персонализација',
      'Image Search': 'Пребарање слики',
      'Analytics': 'Аналитика',
      'Market Heat Map': 'Топлинска мапа на пазарот',
      'Discover market trends and activity hotspots across the Balkans.': 'Откријте трендови на пазарот и активни точки низ Балканот.',
      'View Full Map': 'Погледнете ја целата мапа',
    },
  };

  return mockTranslations[targetLanguage]?.[text] || text;
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
