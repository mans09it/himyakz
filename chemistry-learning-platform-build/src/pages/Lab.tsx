import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { FlaskConical } from 'lucide-react';

export const Lab = () => {
  const { t } = useLanguage();
  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm min-h-[500px] flex flex-col items-center justify-center text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
        <FlaskConical size={48} />
      </div>
      <h1 className="text-3xl font-bold mb-4">{t('lab')}</h1>
      <p className="text-slate-500 max-w-md">
        {t('hero_desc')} (Placeholder for interactive labs)
      </p>
    </div>
  );
};
