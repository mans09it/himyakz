import React, { useState } from 'react';
import { elements, Element } from '@/data/elements';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const categoryColors: Record<string, string> = {
  'nonmetal': 'bg-green-200 text-green-900 border-green-300',
  'noble-gas': 'bg-cyan-200 text-cyan-900 border-cyan-300',
  'alkali-metal': 'bg-red-200 text-red-900 border-red-300',
  'alkaline-earth-metal': 'bg-orange-200 text-orange-900 border-orange-300',
  'metalloid': 'bg-teal-200 text-teal-900 border-teal-300',
  'halogen': 'bg-yellow-200 text-yellow-900 border-yellow-300',
  'post-transition-metal': 'bg-blue-200 text-blue-900 border-blue-300',
  'transition-metal': 'bg-indigo-200 text-indigo-900 border-indigo-300',
  'lanthanide': 'bg-pink-200 text-pink-900 border-pink-300',
  'actinide': 'bg-purple-200 text-purple-900 border-purple-300',
};

export const PeriodicTable = () => {
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const { language, t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h1 className="text-3xl font-bold mb-2">{t('periodic_table')}</h1>
        <p className="text-slate-500">{t('explore_elements')}</p>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-2 mt-4 text-xs">
          {Object.entries(categoryColors).map(([cat, colorClass]) => (
            <span key={cat} className={`px-2 py-1 rounded border ${colorClass} capitalize`}>
              {cat.replace(/-/g, ' ')}
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto pb-8">
        <div className="min-w-[1000px] p-4 bg-white rounded-2xl shadow-sm border border-slate-200 relative">
          <div className="grid grid-cols-18 gap-1 auto-rows-[60px]" style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}>
            {elements.map((element) => (
              <motion.button
                key={element.number}
                layoutId={`element-${element.number}`}
                onClick={() => setSelectedElement(element)}
                className={`
                  relative p-1 rounded-lg border flex flex-col items-center justify-center
                  hover:scale-110 hover:z-10 transition-transform cursor-pointer
                  ${categoryColors[element.category] || 'bg-gray-100'}
                `}
                style={{
                  gridColumn: element.col,
                  gridRow: element.row,
                }}
              >
                <span className="text-[10px] absolute top-1 left-1 opacity-70">{element.number}</span>
                <span className="font-bold text-lg leading-none">{element.symbol}</span>
                <span className="text-[9px] truncate w-full text-center opacity-90">{element.name[language]}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Element Detail Modal/Panel */}
      <AnimatePresence>
        {selectedElement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedElement(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className={`bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full relative overflow-hidden`}
            >
              <div className={`absolute top-0 left-0 right-0 h-32 ${categoryColors[selectedElement.category]} opacity-30`}></div>
              
              <button 
                onClick={() => setSelectedElement(null)}
                className="absolute top-4 right-4 p-2 bg-white/50 rounded-full hover:bg-white transition-colors"
              >
                ✕
              </button>

              <div className="relative pt-12 text-center">
                <div className={`w-24 h-24 mx-auto rounded-2xl flex flex-col items-center justify-center border-4 border-white shadow-lg ${categoryColors[selectedElement.category]} mb-6`}>
                  <span className="text-3xl font-bold">{selectedElement.symbol}</span>
                  <span className="text-sm font-medium">{selectedElement.number}</span>
                </div>
                
                <h2 className="text-4xl font-bold text-slate-900 mb-2">{selectedElement.name[language]}</h2>
                <p className="text-slate-500 capitalize mb-6">{selectedElement.category.replace(/-/g, ' ')}</p>
                
                <div className="bg-slate-50 rounded-xl p-6 text-left space-y-4">
                  <div>
                    <span className="text-slate-400 text-sm uppercase tracking-wider font-bold">Atomic Mass</span>
                    <p className="text-lg font-medium">{selectedElement.weight}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 text-sm uppercase tracking-wider font-bold">Summary</span>
                    <p className="text-slate-700 leading-relaxed">{selectedElement.summary[language]}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
