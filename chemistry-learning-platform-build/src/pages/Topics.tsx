import React from 'react';
import { Link } from 'react-router-dom';
import { curriculum } from '@/data/curriculum';
import { Book, ChevronRight, BarChart } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const Topics = () => {
  const { language, t } = useLanguage();

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t('course_topics')}</h1>
          <p className="text-slate-500 mt-2">Grade 10 Chemistry Curriculum</p>
        </div>
        <div className="hidden sm:block text-sm text-slate-400">
          {curriculum.length} {t('available_topics')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {curriculum.map((topic) => (
          <Link 
            key={topic.id} 
            to={`/topics/${topic.id}`}
            className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-200 flex flex-col h-full"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                <Book size={24} />
              </div>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
              {topic.title[language]}
            </h3>
            <p className="text-slate-500 text-sm line-clamp-3 mb-6 flex-grow">
              {topic.description[language]}
            </p>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1">
                {topic.lectures.length} {t('lectures')}
              </span>
              <span className="flex items-center gap-1">
                 <BarChart size={14} />
                 {topic.quiz.questions.length > 0 ? t('quiz') : ''}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
