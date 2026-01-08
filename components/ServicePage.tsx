import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Star, Shield, Award, Zap, ArrowLeft, Clock } from 'lucide-react';
import { translations } from '../services/translations';
import { Button } from './ui/Button';
import { PricingTier } from '../types';

interface ServicePageProps {
  lang: 'ru' | 'en';
}

export const ServicePage: React.FC<ServicePageProps> = ({ lang }) => {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category, slug]);

  const t = translations[lang];
  const catData = t.categories[category || ''];
  const serviceData = catData?.items.find(i => i.slug === slug);

  if (!serviceData) {
    return (
      <div className="min-h-screen bg-brand-gray dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl text-brand-dark dark:text-white font-serif mb-4">Service Not Found</h2>
          <Link to="/" className="text-brand-blue underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-gray dark:bg-slate-900 min-h-screen pb-20">
      {/* Header Image */}
      <div className="relative h-[50vh] w-full overflow-hidden">
        <img src={serviceData.image} alt={serviceData.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brand-dark/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="container mx-auto px-6">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-brand-blue text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block"
            >
              {catData.title}
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif text-white font-bold max-w-4xl mx-auto"
            >
              {serviceData.title}
            </motion.h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 md:p-12 mb-16">
           <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-blue mb-8 transition-colors text-sm font-bold">
              <ArrowLeft size={16} /> {lang === 'ru' ? 'Назад к списку' : 'Back to list'}
            </Link>
            
            <div className="flex flex-col lg:flex-row gap-12">
               <div className="lg:w-2/3">
                  <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-6">About Service</h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">{serviceData.fullDesc}</p>
                  
                  <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-6">{t.common.whatsIncluded}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {serviceData.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-slate-700/50 border border-gray-100 dark:border-slate-700">
                           <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check size={14} />
                           </div>
                           <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{feature}</span>
                        </div>
                     ))}
                  </div>

                  {/* Why Us */}
                  <div className="mt-16">
                     <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-8 flex items-center gap-3">
                        <span className="w-8 h-1 bg-brand-blue rounded-full"></span> {t.common.whyUs}
                     </h3>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center">
                           <div className="w-12 h-12 mx-auto bg-blue-50 dark:bg-slate-700 text-brand-blue rounded-2xl flex items-center justify-center mb-3">
                              <Shield size={24} />
                           </div>
                           <h4 className="font-bold text-sm text-brand-dark dark:text-white">Safety</h4>
                        </div>
                        <div className="text-center">
                           <div className="w-12 h-12 mx-auto bg-blue-50 dark:bg-slate-700 text-brand-blue rounded-2xl flex items-center justify-center mb-3">
                              <Award size={24} />
                           </div>
                           <h4 className="font-bold text-sm text-brand-dark dark:text-white">Expertise</h4>
                        </div>
                        <div className="text-center">
                           <div className="w-12 h-12 mx-auto bg-blue-50 dark:bg-slate-700 text-brand-blue rounded-2xl flex items-center justify-center mb-3">
                              <Clock size={24} />
                           </div>
                           <h4 className="font-bold text-sm text-brand-dark dark:text-white">On Time</h4>
                        </div>
                        <div className="text-center">
                           <div className="w-12 h-12 mx-auto bg-blue-50 dark:bg-slate-700 text-brand-blue rounded-2xl flex items-center justify-center mb-3">
                              <Zap size={24} />
                           </div>
                           <h4 className="font-bold text-sm text-brand-dark dark:text-white">Creativity</h4>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Sidebar */}
               <div className="lg:w-1/3">
                  <div className="sticky top-28 space-y-6">
                     <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue opacity-20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                        <h3 className="text-2xl font-serif mb-2">{t.common.pricing}</h3>
                        <p className="text-gray-400 text-sm mb-6">Choose the perfect package</p>
                        
                        <div className="space-y-4">
                           {serviceData.pricing.map((tier, idx) => (
                              <div 
                                 key={idx} 
                                 className={`p-4 rounded-xl border transition-all cursor-pointer ${
                                    tier.isPopular 
                                    ? 'bg-white text-brand-dark border-transparent shadow-md transform scale-105' 
                                    : 'bg-transparent border-white/20 hover:bg-white/5 text-white'
                                 }`}
                              >
                                 <div className="flex justify-between items-center mb-1">
                                    <span className="font-bold text-lg">{tier.name}</span>
                                    {tier.isPopular && <span className="text-[10px] uppercase font-bold bg-brand-red text-white px-2 py-0.5 rounded-full">Hot</span>}
                                 </div>
                                 <div className={`text-sm font-bold ${tier.isPopular ? 'text-brand-blue' : 'text-gray-400'}`}>{tier.price}</div>
                              </div>
                           ))}
                        </div>
                        
                        <Button variant="blue" className="w-full mt-8 shadow-lg shadow-blue-500/20">
                           {t.common.bookNow}
                        </Button>
                     </div>
                     
                     <div className="bg-blue-50 dark:bg-slate-700 p-6 rounded-3xl border border-blue-100 dark:border-slate-600">
                        <h4 className="font-bold text-brand-dark dark:text-white mb-2">Need Help?</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">Our manager will answer all your questions within 15 minutes.</p>
                        <a href="#" className="text-brand-blue font-bold text-sm hover:underline">Chat in WhatsApp</a>
                     </div>
                  </div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};