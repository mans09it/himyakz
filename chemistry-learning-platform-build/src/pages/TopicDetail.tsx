import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { curriculum } from '@/data/curriculum';
import { BookOpen, PenTool, Upload, Award, ArrowLeft, Play, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export const TopicDetail = () => {
  const { topicId } = useParams();
  const { language, t } = useLanguage();
  const topic = curriculum.find(t => t.id === topicId);
  const [activeTab, setActiveTab] = useState<'lectures' | 'exercises' | 'homework' | 'quiz'>('lectures');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  if (!topic) {
    return <div className="p-8 text-center">Topic not found</div>;
  }

  const handleQuizSubmit = () => {
    setShowResults(true);
  };

  const handleOptionSelect = (questionId: string, optionIndex: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  return (
    <div className="space-y-6">
      <Link to="/topics" className="inline-flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-4">
        <ArrowLeft size={16} className="mr-1" /> {t('topics')}
      </Link>

      <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{topic.title[language]}</h1>
        <p className="text-slate-500">{topic.description[language]}</p>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-2">
        {[
          { id: 'lectures', label: t('lectures'), icon: BookOpen },
          { id: 'exercises', label: t('exercises'), icon: PenTool },
          { id: 'homework', label: t('homework'), icon: Upload },
          { id: 'quiz', label: t('quiz'), icon: Award },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all
              ${activeTab === tab.id 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'}
            `}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-2xl shadow-sm p-6 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'lectures' && (
              <div className="space-y-8">
                {topic.lectures.length > 0 ? (
                  topic.lectures.map((lecture) => (
                    <div key={lecture.id} className="border-b border-slate-100 pb-8 last:border-0 last:pb-0">
                      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Play size={24} className="text-indigo-500" />
                        {lecture.title[language]}
                      </h2>
                      <div className="prose prose-indigo max-w-none text-slate-600" dangerouslySetInnerHTML={{ __html: lecture.content[language] }} />
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400 italic">No lectures available yet.</p>
                )}
              </div>
            )}

            {activeTab === 'exercises' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">{t('exercises')}</h2>
                {topic.exercises.length > 0 ? (
                  topic.exercises.map((ex, idx) => (
                    <div key={ex.id} className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                      <div className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <div className="space-y-4 w-full">
                          <p className="font-medium text-lg">{ex.question[language]}</p>
                          {ex.options && (
                            <div className="space-y-2">
                              {ex.options.map((opt, i) => (
                                <label key={i} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors">
                                  <input type="radio" name={`ex-${ex.id}`} className="w-4 h-4 text-indigo-600" />
                                  <span>{opt[language]}</span>
                                </label>
                              ))}
                            </div>
                          )}
                          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
                            {t('check_answer')}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                   <p className="text-slate-400 italic">No exercises available yet.</p>
                )}
              </div>
            )}

            {activeTab === 'homework' && (
              <div className="max-w-2xl mx-auto text-center space-y-6 py-12">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-500">
                  <Upload size={40} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">{t('upload_hw')}</h2>
                  <p className="text-slate-500">{t('submit')} PDF, DOCX, JPG.</p>
                </div>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 hover:bg-slate-50 transition-colors cursor-pointer">
                  <p className="text-slate-600 font-medium">{t('drag_drop')}</p>
                </div>
                <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all">
                  {t('submit')}
                </button>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="space-y-6">
                 <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">{topic.quiz.title[language]}</h2>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      {topic.quiz.questions.length} Questions
                    </span>
                 </div>
                 
                 {topic.quiz.questions.length > 0 ? (
                   <div className="space-y-6">
                     {topic.quiz.questions.map((q, idx) => {
                        const isCorrect = selectedAnswers[q.id] === q.correctAnswerIndex;
                        const isAnswered = selectedAnswers[q.id] !== undefined;

                        return (
                        <div key={q.id} className={`border rounded-xl p-6 transition-colors ${showResults ? (isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50') : 'border-slate-200'}`}>
                          <h3 className="font-medium text-lg mb-4">{idx + 1}. {q.question[language]}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options?.map((opt, i) => (
                              <button 
                                key={i} 
                                onClick={() => handleOptionSelect(q.id, i)}
                                disabled={showResults}
                                className={`p-4 text-left rounded-lg border transition-all
                                  ${selectedAnswers[q.id] === i ? 'bg-indigo-100 border-indigo-500 ring-1 ring-indigo-500' : 'border-slate-200 hover:bg-indigo-50'}
                                  ${showResults && i === q.correctAnswerIndex ? '!bg-green-200 !border-green-500' : ''}
                                  ${showResults && selectedAnswers[q.id] === i && i !== q.correctAnswerIndex ? '!bg-red-200 !border-red-500' : ''}
                                `}
                              >
                                {opt[language]}
                              </button>
                            ))}
                          </div>
                          {showResults && !isCorrect && (
                            <div className="mt-4 text-sm text-red-600 font-medium">
                               Correct answer: {q.options?.[q.correctAnswerIndex][language]}
                            </div>
                          )}
                        </div>
                     )})}
                     
                     {!showResults && (
                       <div className="flex justify-end pt-4">
                          <button 
                            onClick={handleQuizSubmit}
                            disabled={Object.keys(selectedAnswers).length < topic.quiz.questions.length}
                            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                             <CheckCircle size={20} /> {t('submit')}
                          </button>
                       </div>
                     )}
                   </div>
                 ) : (
                    <p className="text-slate-400 italic">No quiz available yet.</p>
                 )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
