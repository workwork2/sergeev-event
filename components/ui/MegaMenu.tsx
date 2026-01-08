import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Sparkles } from 'lucide-react';
import { Translations } from '../../types';

interface MegaMenuProps {
  t: Translations;
  lang: string;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ t, lang }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [
    { key: 'corporate', label: t.nav.corporate },
    { key: 'celebrations', label: t.nav.celebrations },
    { key: 'private', label: t.nav.private },
    { key: 'rental', label: t.nav.rental },
  ];

  return (
    <nav className="flex items-center h-full gap-2">
      {categories.map((cat) => (
        <div
          key={cat.key}
          className="relative h-full flex items-center"
          onMouseEnter={() => setActiveCategory(cat.key)}
          onMouseLeave={() => setActiveCategory(null)}
        >
          <button 
            className={`
              flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300
              ${activeCategory === cat.key 
                ? 'bg-brand-blue-light dark:bg-slate-800 text-brand-blue' 
                : 'text-gray-600 dark:text-gray-300 hover:text-brand-dark dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800'}
            `}
          >
            {cat.label}
            <ChevronDown size={14} className={`transition-transform duration-300 ${activeCategory === cat.key ? 'rotate-180 text-brand-blue' : 'text-gray-400'}`} />
          </button>

          <AnimatePresence>
            {activeCategory === cat.key && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="fixed top-[90px] left-0 w-full z-40 px-6"
              >
                {/* Centered Floating Menu Container */}
                <div className="container mx-auto max-w-6xl bg-white dark:bg-slate-900 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-slate-800 overflow-hidden">
                  <div className="grid grid-cols-12">
                    
                    {/* Category Intro */}
                    <div className="col-span-3 bg-gray-50 dark:bg-slate-800 p-10 border-r border-gray-100 dark:border-slate-700 flex flex-col justify-between">
                       <div>
                         <h3 className="text-3xl font-serif text-brand-dark dark:text-white mb-4 leading-none">
                           {cat.label}
                         </h3>
                         <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                           {t.categories[cat.key]?.description}
                         </p>
                       </div>
                       <Link 
                          to="#" 
                          className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm hover:underline mt-6"
                        >
                          View All Services <ArrowRight size={16} />
                       </Link>
                    </div>

                    {/* Links Grid */}
                    <div className="col-span-5 p-8 grid grid-cols-1 gap-2 overflow-y-auto max-h-[400px]">
                       {t.categories[cat.key]?.items.map((item, idx) => (
                          <Link
                            key={item.slug}
                            to={`/service/${cat.key}/${item.slug}`}
                            onClick={() => setActiveCategory(null)}
                            className="group flex items-center justify-between p-4 rounded-xl hover:bg-brand-blue-light/50 dark:hover:bg-slate-800 transition-colors"
                          >
                             <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 flex items-center justify-center text-xs font-bold text-brand-blue shadow-sm group-hover:bg-brand-blue group-hover:text-white transition-colors">
                                  {idx + 1}
                                </div>
                                <div>
                                  <span className="text-brand-dark dark:text-white font-bold text-base block group-hover:text-brand-blue transition-colors">{item.title}</span>
                                  <span className="text-xs text-gray-400 group-hover:text-gray-500">{item.shortDesc}</span>
                                </div>
                             </div>
                             <ArrowRight className="text-gray-300 group-hover:text-brand-blue -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" size={18} />
                          </Link>
                       ))}
                       {(!t.categories[cat.key] || t.categories[cat.key].items.length === 0) && (
                          <div className="flex flex-col items-center justify-center h-full text-gray-400 py-10">
                             <Sparkles className="mb-2 opacity-50 text-brand-blue" />
                             <span className="text-xs font-bold uppercase tracking-widest">Coming Soon</span>
                          </div>
                       )}
                    </div>

                    {/* Featured Image */}
                    <div className="col-span-4 relative h-full min-h-[300px] overflow-hidden group">
                       <img 
                          src={t.categories[cat.key]?.items[0]?.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80'} 
                          alt="Featured" 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
                       <div className="absolute bottom-8 left-8 right-8 z-10">
                          <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block border border-white/30">
                            Most Popular
                          </span>
                          <p className="text-white font-serif text-2xl leading-tight">
                            Create Unforgettable Moments
                          </p>
                       </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  );
};