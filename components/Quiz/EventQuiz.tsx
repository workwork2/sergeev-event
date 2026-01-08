import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check } from 'lucide-react';
import { translations } from '../../services/translations';

interface EventQuizProps {
  isOpen: boolean;
  onClose: () => void;
  lang: string;
}

export const EventQuiz: React.FC<EventQuizProps> = ({ isOpen, onClose, lang }) => {
  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const t = translations[lang].quiz;
  const totalSteps = 4;

  const questions = [
    {
      q: t.questions.q1,
      options: t.questions.options1
    },
    {
      q: t.questions.q2,
      options: t.questions.options2
    },
    {
      q: t.questions.q3,
      options: t.questions.options3
    },
    {
      q: t.questions.q4,
      options: t.questions.options4
    }
  ];

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    // Slight delay to show selection effect before moving next
    setTimeout(() => {
        if (step < totalSteps - 1) {
            setStep(step + 1);
            setSelectedOption(null);
        } else {
            alert(t.thanks);
            onClose();
            setStep(0);
            setSelectedOption(null);
        }
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header with Progress */}
            <div className="p-8 pb-4 relative z-20">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex flex-col">
                        <span className="text-xs font-extrabold tracking-widest text-brand-blue uppercase mb-1">
                            {t.step} {step + 1}
                        </span>
                        <div className="flex gap-1">
                             {Array.from({ length: totalSteps }).map((_, i) => (
                                 <div 
                                    key={i} 
                                    className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-brand-blue' : 'w-4 bg-gray-200 dark:bg-slate-600'}`}
                                 />
                             ))}
                        </div>
                    </div>
                    
                    {/* Distinct Close Button */}
                    <button 
                        onClick={onClose} 
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-gray-300 hover:bg-brand-red hover:text-white transition-all shadow-sm"
                    >
                        <X size={20} strokeWidth={2.5} />
                    </button>
                </div>

                <h3 className="text-3xl font-bold text-brand-dark dark:text-white leading-tight">
                    {questions[step].q}
                </h3>
            </div>

            {/* Scrollable Options Area */}
            <div className="p-8 pt-2 overflow-y-auto custom-scrollbar">
                <div className="flex flex-col gap-3">
                {questions[step].options.map((opt, idx) => {
                    const isSelected = selectedOption === opt;
                    return (
                        <motion.button
                            key={idx}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => handleOptionClick(opt)}
                            className={`
                                relative p-5 rounded-2xl text-left transition-all duration-200 border-2 shadow-sm flex justify-between items-center group
                                ${isSelected 
                                    ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-blue-500/30' 
                                    : 'bg-white dark:bg-slate-700 border-gray-100 dark:border-slate-600 text-brand-dark dark:text-white hover:border-brand-blue dark:hover:border-brand-blue hover:shadow-md'
                                }
                            `}
                        >
                            <span className="font-bold text-lg">{opt}</span>
                            
                            {/* Icon changes based on selection */}
                            <div className={`
                                w-8 h-8 rounded-full flex items-center justify-center transition-colors
                                ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-50 dark:bg-slate-600 text-gray-400 group-hover:text-brand-blue'}
                            `}>
                                {isSelected ? <Check size={18} strokeWidth={3} /> : <ArrowRight size={18} />}
                            </div>
                        </motion.button>
                    );
                })}
                </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-700 flex items-center justify-center gap-3">
                <div className="relative">
                    <img src="https://randomuser.me/api/portraits/women/44.jpg" className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-700" alt="Manager" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-700"></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {t.manager}
                </p>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};