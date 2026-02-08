import React, { useState } from 'react';
import { cations, anions, solubilityData, getSolubility, SolubilityStatus } from '@/data/solubility';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Solubility = () => {
  const { t } = useLanguage();
  const [hoveredCell, setHoveredCell] = useState<{ cation: string; anion: string } | null>(null);

  const getStatusColor = (status: SolubilityStatus) => {
    switch (status) {
      case 'S': return 'bg-green-100 text-green-700 hover:bg-green-200';
      case 'I': return 'bg-red-100 text-red-700 hover:bg-red-200';
      case 'P': return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200';
      case 'D': return 'bg-orange-100 text-orange-700 hover:bg-orange-200';
      default: return 'bg-gray-50 text-gray-400';
    }
  };

  const getStatusLabel = (status: SolubilityStatus) => {
    switch (status) {
      case 'S': return 'Soluble';
      case 'I': return 'Insoluble';
      case 'P': return 'Sparingly';
      case 'D': return 'Decomposes';
      default: return '-';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h1 className="text-3xl font-bold mb-2">{t('solubility')}</h1>
        <p className="text-slate-500">Interactive Solubility Chart (Salt Analysis)</p>
        
        <div className="flex gap-4 mt-4 text-sm">
           <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div> Soluble (S)</div>
           <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-100 border border-red-200 rounded"></div> Insoluble (I)</div>
           <div className="flex items-center gap-2"><div className="w-4 h-4 bg-yellow-100 border border-yellow-200 rounded"></div> Sparingly Soluble (P)</div>
           <div className="flex items-center gap-2"><div className="w-4 h-4 bg-orange-100 border border-orange-200 rounded"></div> Decomposes (D)</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse">
          <thead>
            <tr>
              <th className="p-2 border-b border-r border-slate-100 bg-slate-50 sticky left-0 z-10">
                Anions \ Cations
              </th>
              {cations.map(cat => (
                <th key={cat} className="p-2 border-b border-slate-100 min-w-[50px] text-sm font-bold text-slate-700">
                  <span dangerouslySetInnerHTML={{ __html: cat.replace(/(\d+)([+-])/, '<sup>$1$2</sup>').replace(/([+-])/, '<sup>$1</sup>') }} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {anions.map(anion => (
              <tr key={anion}>
                <th className="p-2 border-r border-slate-100 text-left bg-slate-50 sticky left-0 z-10 font-bold text-slate-700">
                   <span dangerouslySetInnerHTML={{ __html: anion.replace(/(\d+)([+-])/, '<sup>$1$2</sup>').replace(/(\d+)\s/, '<sub>$1</sub>').replace(/([+-])/, '<sup>$1</sup>') }} />
                </th>
                {cations.map(cation => {
                  const status = getSolubility(cation, anion);
                  return (
                    <motion.td
                      key={`${anion}-${cation}`}
                      onMouseEnter={() => setHoveredCell({ cation, anion })}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`
                        p-2 text-center border border-slate-50 cursor-pointer font-medium text-sm transition-colors
                        ${getStatusColor(status)}
                      `}
                    >
                      {status}
                    </motion.td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {hoveredCell && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-8 right-8 bg-white p-4 rounded-xl shadow-xl border border-indigo-100 z-50 pointer-events-none"
          >
             <p className="font-bold text-lg mb-1 flex gap-2">
                {hoveredCell.cation} + {hoveredCell.anion}
             </p>
             <p className="text-slate-500">
               Status: <span className="font-medium text-indigo-600">{getStatusLabel(getSolubility(hoveredCell.cation, hoveredCell.anion))}</span>
             </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
