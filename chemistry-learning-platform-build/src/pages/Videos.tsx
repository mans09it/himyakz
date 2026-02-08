import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Video } from 'lucide-react';

export const Videos = () => {
  const { t } = useLanguage();
  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm min-h-[500px] flex flex-col items-center justify-center text-center">
      <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-600">
        <Video size={48} />
      </div>
      <h1 className="text-3xl font-bold mb-4">{t('videos')}</h1>
      <p className="text-slate-500 max-w-md">
         Video lessons coming soon...
      </p>
    </div>
  );
};
