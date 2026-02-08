import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'kz' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  'home': { kz: 'Басты бет', en: 'Home' },
  'topics': { kz: 'Тақырыптар', en: 'Topics' },
  'periodic_table': { kz: 'Периодтық кесте', en: 'Periodic Table' },
  'solubility': { kz: 'Ерігіштік', en: 'Solubility' },
  'lab': { kz: 'Зертхана', en: 'Laboratory' },
  'videos': { kz: 'Видеолар', en: 'Videos' },
  'start_learning': { kz: 'Оқуды бастау', en: 'Start Learning' },
  'explore_elements': { kz: 'Элементтерді зерттеу', en: 'Explore Elements' },
  'hero_title': { kz: '10-сынып Химиясын', en: 'Master Grade 10' },
  'hero_subtitle': { kz: 'Меңгеріңіз', en: 'Chemistry' },
  'hero_desc': { 
    kz: 'Қазақстандық бағдарламаға сәйкес интерактивті сабақтар, виртуалды зертханалар және толық ресурстар.', 
    en: 'Interactive lessons, virtual labs, and comprehensive resources tailored for the Kazakh curriculum.' 
  },
  'footer_text': { kz: '© 2025 Himiya Lab. 10-сыныпқа арналған білім беру платформасы.', en: '© 2025 Himiya Lab. Grade 10 Chemistry Platform.' },
  'empowering': { kz: 'Қазақстан оқушыларының білімін шыңдау.', en: 'Empowering Students in Kazakhstan & Beyond.' },
  'course_topics': { kz: 'Курс тақырыптары', en: 'Course Topics' },
  'available_topics': { kz: 'тақырып қолжетімді', en: 'Topics Available' },
  'lectures': { kz: 'Дәрістер', en: 'Lectures' },
  'exercises': { kz: 'Жаттығулар', en: 'Exercises' },
  'homework': { kz: 'Үй жұмысы', en: 'Homework' },
  'quiz': { kz: 'Тест', en: 'Quiz' },
  'submit': { kz: 'Жіберу', en: 'Submit' },
  'check_answer': { kz: 'Жауапты тексеру', en: 'Check Answer' },
  'correct': { kz: 'Дұрыс!', en: 'Correct!' },
  'incorrect': { kz: 'Қате, қайталап көріңіз.', en: 'Incorrect, try again.' },
  'upload_hw': { kz: 'Үй жұмысын жүктеу', en: 'Upload Homework' },
  'drag_drop': { kz: 'Файлдарды осында сүйреңіз', en: 'Drag and drop your files here' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('kz');

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
