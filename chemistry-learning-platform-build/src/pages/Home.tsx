import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Atom, Award, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export const Home = () => {
  const { t } = useLanguage();

  const features = [
    { icon: BookOpen, title: t('topics'), desc: "Grade 10 Curriculum", link: "/topics", color: "text-blue-500", bg: "bg-blue-50" },
    { icon: PlayCircle, title: t('videos'), desc: "Visual Explanations", link: "/videos", color: "text-red-500", bg: "bg-red-50" },
    { icon: Atom, title: t('lab'), desc: "Virtual Experiments", link: "/lab", color: "text-green-500", bg: "bg-green-50" },
    { icon: Award, title: t('quiz'), desc: "Test Knowledge", link: "/topics", color: "text-amber-500", bg: "bg-amber-50" }
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 text-white shadow-2xl transform transition-all hover:scale-[1.01]">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight"
            >
              {t('hero_title')} <br/>
              <span className="text-yellow-300 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundImage: 'linear-gradient(to right, #fde047, #eab308)' }}>{t('hero_subtitle')}</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xl md:text-2xl text-indigo-100 max-w-xl leading-relaxed"
            >
              {t('hero_desc')}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link to="/topics" className="px-8 py-4 bg-white text-indigo-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:bg-gray-50 transition-all flex items-center gap-2 transform hover:-translate-y-1">
                {t('start_learning')} <ArrowRight size={20} />
              </Link>
              <Link to="/periodic-table" className="px-8 py-4 bg-indigo-900/40 backdrop-blur-md text-white border border-white/30 font-bold rounded-2xl hover:bg-indigo-900/60 transition-all transform hover:-translate-y-1">
                {t('explore_elements')}
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="hidden md:block relative"
          >
            <div className="absolute inset-0 bg-indigo-500/30 blur-3xl rounded-full"></div>
            <Atom size={280} className="text-white/90 relative z-10 animate-spin-slow" style={{ animationDuration: '20s' }} />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link to={feature.link} className="group block h-full p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.bg} transition-transform group-hover:scale-110 duration-300`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 text-base">{feature.desc}</p>
            </Link>
          </motion.div>
        ))}
      </section>

      {/* Quote/Motivation */}
      <section className="bg-slate-900 rounded-3xl p-10 md:p-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500 via-slate-900 to-slate-900"></div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">"Химия — бұл жай ғана пән емес, бұл әлемді тану кілті."</h2>
          <p className="text-xl text-indigo-300 font-light">
            Атомдар, молекулалар және реакциялар әлеміне саяхат жасаңыз.
          </p>
        </div>
      </section>
    </div>
  );
};
