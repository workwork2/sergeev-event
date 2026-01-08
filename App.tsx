
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Globe, Mail, ArrowRight, ArrowUpRight, Check, PenTool, Briefcase, Moon, Sun } from 'lucide-react';

import { translations } from './services/translations';
import { APP_NAME, DEFAULT_LANG } from './constants';
import { MegaMenu } from './components/ui/MegaMenu';
import { Button } from './components/ui/Button';
import { ServicePage } from './components/ServicePage';
import { EventQuiz } from './components/Quiz/EventQuiz';
import { PortfolioCard } from './components/Portfolio/PortfolioCard';
import { Translations } from './types';

// Refined Fixed Sidebar
const FixedSideBar = ({ toggleQuiz, t }: { toggleQuiz: () => void, t: Translations }) => {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = '#portfolio';
    }
  };

  return (
    <div className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-4">
          <motion.button 
             whileHover={{ x: -5 }}
             className="w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-800 text-brand-blue rounded-full shadow-lg hover:bg-brand-blue hover:text-white transition-all relative group border border-gray-100 dark:border-slate-700"
             title={t.nav.contact}
          >
             <Mail size={20} strokeWidth={2} />
             <span className="absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1 bg-brand-dark text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
               {t.nav.contact}
             </span>
          </motion.button>

          <motion.button 
             onClick={toggleQuiz}
             whileHover={{ x: -5 }}
             className="w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-800 text-brand-red rounded-full shadow-lg hover:bg-brand-red hover:text-white transition-all relative group border border-gray-100 dark:border-slate-700"
             title={t.common.calculateBudget}
          >
             <PenTool size={20} strokeWidth={2} /> 
             <span className="absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1 bg-brand-dark text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
               {t.common.calculateBudget}
             </span>
          </motion.button>

          <motion.button 
              onClick={scrollToPortfolio}
              whileHover={{ x: -5 }}
              className="w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-800 text-brand-dark dark:text-white rounded-full shadow-lg hover:bg-brand-dark hover:text-white transition-all relative group border border-gray-100 dark:border-slate-700"
              title={t.common.ourWorks}
           >
              <Briefcase size={20} strokeWidth={2} />
              <span className="absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1 bg-brand-dark text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                 {t.common.ourWorks}
              </span>
           </motion.button>

          <motion.button 
             whileHover={{ x: -5 }}
             className="w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-800 text-brand-blue rounded-full shadow-lg hover:bg-brand-blue hover:text-white transition-all relative group border border-gray-100 dark:border-slate-700"
             title="Call Us"
          >
             <Phone size={20} strokeWidth={2} />
             <span className="absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1 bg-brand-dark text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
               +1 (800) 123-45-67
             </span>
          </motion.button>
    </div>
  );
}

// Mobile Bottom Sticky Bar
const MobileBottomBar = ({ toggleQuiz, t }: { toggleQuiz: () => void, t: Translations }) => {
    const scrollToPortfolio = () => {
      const element = document.getElementById('portfolio');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.hash = '#portfolio';
      }
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 z-50 flex justify-around items-center p-3 border-t border-gray-100 dark:border-slate-800 md:hidden pb-safe">
            <a href="tel:+18001234567" className="flex flex-col items-center text-gray-400 hover:text-brand-blue">
                <Phone size={24} />
                <span className="text-[10px] mt-1 font-bold">{t.nav.contact}</span>
            </a>
             <button onClick={toggleQuiz} className="flex items-center justify-center bg-brand-blue text-white rounded-full w-12 h-12 shadow-lg shadow-blue-500/30 -mt-6 border-4 border-gray-50 dark:border-slate-800">
                <PenTool size={20} />
            </button>
            <button onClick={scrollToPortfolio} className="flex flex-col items-center text-gray-400 hover:text-brand-dark dark:hover:text-white">
                <Briefcase size={24} />
                <span className="text-[10px] mt-1 font-bold">{t.common.ourWorks}</span>
            </button>
        </div>
    )
}

const Layout = ({ children, lang, setLang, toggleQuiz, isDark, toggleDark }: any) => {
  const t = translations[lang];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Handle Scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col bg-brand-gray dark:bg-brand-dark text-brand-dark dark:text-white overflow-x-hidden font-sans selection:bg-brand-blue selection:text-white pb-20 md:pb-0 transition-colors duration-300`}>
      <FixedSideBar toggleQuiz={toggleQuiz} t={t} />
      <MobileBottomBar toggleQuiz={toggleQuiz} t={t} />

      {/* Modern Friendly Header */}
      <header 
        className={`fixed w-full top-0 z-50 transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-soft py-3 border-gray-100 dark:border-slate-800' 
            : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-5 border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Match Screenshot */}
          <Link to="/" className="flex items-center gap-4 z-50 group select-none">
             {/* Icon Square */}
             <div className="w-12 h-12 bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] rounded-[16px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="font-sans font-extrabold text-2xl">S</span>
             </div>
             
             <div className="flex flex-col justify-center h-12">
                <div className="flex items-baseline">
                   <span className="font-sans font-extrabold tracking-wide text-2xl leading-none text-[#0F172A] dark:text-white">
                     SERGEEV
                   </span>
                   {/* Dot - using a softer salmon/red tone from reference */}
                   <span className="w-2.5 h-2.5 bg-[#F87171] rounded-full ml-1.5 mb-1.5"></span>
                </div>
                <span className="text-[11px] font-bold tracking-[0.35em] text-gray-400 dark:text-gray-500 uppercase leading-none mt-1">
                  EVENT
                </span>
             </div>
          </Link>

          {/* Nav */}
          <div className="hidden lg:block h-10">
            <MegaMenu t={t} lang={lang} />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button 
                onClick={toggleDark}
                className="p-2 rounded-full text-gray-400 hover:text-brand-blue hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button 
              onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
              className="text-xs font-extrabold uppercase hover:text-brand-blue transition-colors text-gray-400 flex items-center gap-1 bg-gray-50 dark:bg-slate-800 px-3 py-2 rounded-full border border-gray-100 dark:border-slate-700 hover:border-brand-blue/30"
            >
              <Globe size={14} /> {lang}
            </button>

            <Button variant="blue" size="sm" className="hidden md:inline-flex shadow-glow hover:shadow-blue-500/40" onClick={toggleQuiz}>
              {t.nav.getQuote}
            </Button>

            {/* Mobile Toggle */}
            <button className="lg:hidden text-brand-dark dark:text-white p-2 bg-gray-50 dark:bg-slate-800 rounded-full" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: "spring", damping: 25 }}
          className="fixed inset-0 z-[60] bg-white dark:bg-slate-900 flex flex-col"
        >
          <div className="p-6 flex justify-between items-center border-b border-gray-100 dark:border-slate-800">
             <span className="font-serif font-bold text-xl text-brand-blue">MENU</span>
             <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-gray-100 dark:bg-slate-800 rounded-full text-brand-dark dark:text-white"><X size={24} /></button>
          </div>
          <div className="p-6 flex flex-col gap-6 overflow-y-auto">
            {Object.entries(t.categories).map(([key, cat]) => (
               <div key={key}>
                 <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">{cat.title}</h4>
                 <div className="flex flex-col gap-2">
                    {cat.items.map(item => (
                      <Link 
                        key={item.slug} 
                        to={`/service/${key}/${item.slug}`} 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-xl font-medium text-brand-dark dark:text-white py-2 border-b border-gray-50 dark:border-slate-800 hover:text-brand-blue transition-colors flex justify-between items-center"
                      >
                        {item.title}
                        <ArrowRight size={16} className="text-gray-300" />
                      </Link>
                    ))}
                 </div>
               </div>
            ))}
            <div className="mt-4">
               <Button onClick={() => { setIsMobileMenuOpen(false); toggleQuiz(); }} className="w-full" variant="blue">
                  {t.nav.getQuote}
               </Button>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>

      <main className="flex-grow pt-[80px]">
        {children}
      </main>

      {/* Footer - Navy Blue */}
      <footer className="bg-brand-dark text-white pt-20 pb-20 md:pb-10 rounded-t-[40px] mt-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
             <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <span className="font-serif font-bold text-lg text-brand-dark">S</span>
                  </div>
                  <span className="font-serif font-bold text-xl">Sergeev Event</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {t.footer.desc}
                </p>
                <div className="flex gap-4">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-blue transition-colors cursor-pointer">
                        <ArrowUpRight size={18} />
                     </div>
                   ))}
                </div>
             </div>
             
             <div>
                <h4 className="font-bold mb-6 text-lg">{t.footer.services}</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.nav.corporate}</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.categories.private.items[0].title}</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.categories.corporate.items[1].title}</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.nav.rental}</Link></li>
                </ul>
             </div>

             <div>
                <h4 className="font-bold mb-6 text-lg">{t.footer.company}</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.footer.links.about}</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.footer.links.portfolio}</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.footer.links.careers}</Link></li>
                   <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">{t.footer.links.contact}</Link></li>
                </ul>
             </div>

             <div>
                <h4 className="font-bold mb-6 text-lg">{t.footer.subscribe}</h4>
                <p className="text-gray-400 text-sm mb-4">{t.footer.subscribeDesc}</p>
                <div className="flex gap-2 bg-white/5 p-1 rounded-full border border-white/10">
                   <input type="email" placeholder="Email" className="bg-transparent px-4 py-2 outline-none text-sm w-full text-white placeholder-gray-500" />
                   <button className="bg-brand-blue w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                      <ArrowRight size={16} />
                   </button>
                </div>
             </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
             <p>© {new Date().getFullYear()} Sergeev Event Agency. {t.footer.rights}</p>
             <div className="flex gap-6">
                <Link to="#" className="hover:text-white">{t.footer.privacy}</Link>
                <Link to="#" className="hover:text-white">{t.footer.terms}</Link>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const HomePage = ({ lang, t, toggleQuiz }: { lang: string, t: Translations, toggleQuiz: () => void }) => {
  return (
    <>
      {/* Hero Section - Light & Airy */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-gray dark:bg-slate-900 pt-10">
        
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
           >
              <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-full shadow-sm mb-6 border border-gray-100 dark:border-slate-700">
                 <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></span>
                 <span className="text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wide">{t.hero.topRated}</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark dark:text-white mb-6 leading-[1.1]">
                {t.hero.title} <br />
                <span className="text-brand-blue relative inline-block">
                   {t.hero.titleHighlight}
                   <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-300 -z-10 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                   </svg>
                </span>
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-lg">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                 <Button onClick={toggleQuiz} variant="blue" size="lg" className="shadow-lg shadow-blue-500/30">
                    {t.hero.cta}
                 </Button>
                 <Button variant="outline" size="lg" className="dark:text-white dark:border-white dark:hover:bg-white dark:hover:text-brand-dark">
                    {t.hero.seePortfolio}
                 </Button>
              </div>

              {/* Trust badges - Updated to match screenshot */}
              <div className="mt-12 flex items-center">
                 <div className="flex -space-x-4">
                    {[1,2,3].map(i => (
                       <div key={i} className="relative z-10 rounded-full border-4 border-white dark:border-slate-900 w-12 h-12 overflow-hidden">
                           <img src={`https://randomuser.me/api/portraits/men/${i*10 + 5}.jpg`} className="w-full h-full object-cover" alt="user" />
                       </div>
                    ))}
                    <div className="relative z-10 w-12 h-12 rounded-full bg-gray-100 dark:bg-slate-700 border-4 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
                        +2k
                    </div>
                 </div>
                 <div className="ml-6 flex items-center gap-2">
                    <span className="text-2xl font-bold text-brand-dark dark:text-white">5.0</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 max-w-[150px] leading-tight">
                        {t.common.reviews}
                    </span>
                 </div>
              </div>
           </motion.div>

           <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block h-[600px]"
           >
              {/* Abstract Shape Background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100 to-red-50 dark:from-blue-900/20 dark:to-red-900/20 rounded-full blur-3xl opacity-60" />
              
              {/* Main Image Composition */}
              <div className="relative z-10 w-full h-full">
                 <img 
                    src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80" 
                    className="absolute top-0 right-0 w-3/4 h-3/4 object-cover rounded-[40px] shadow-2xl z-10 border-4 border-white dark:border-slate-800" 
                    alt="Event" 
                 />
                 <img 
                    src="https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&q=80" 
                    className="absolute bottom-0 left-0 w-1/2 h-1/2 object-cover rounded-[40px] shadow-xl border-8 border-white dark:border-slate-900 z-20" 
                    alt="Wedding" 
                 />
                 
                 {/* Floating Card */}
                 <div className="absolute top-1/4 left-0 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl z-30 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                       <Check size={20} />
                    </div>
                    <div>
                       <p className="font-bold text-sm text-brand-dark dark:text-white">Event Success</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400">100% Satisfaction</p>
                    </div>
                 </div>
              </div>
           </motion.div>
        </div>
      </section>

      {/* Services Section - Clean Cards */}
      <section className="py-24 bg-white dark:bg-slate-900/50">
        <div className="container mx-auto px-6">
           <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-2 block">{t.home.expertiseTitle}</span>
              <h2 className="text-4xl font-serif text-brand-dark dark:text-white mb-4">{t.home.expertiseSubtitle}</h2>
              <p className="text-gray-500 dark:text-gray-400">{t.home.expertiseDesc}</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {Object.entries(t.categories).map(([key, cat]: [string, any], idx) => (
                <Link 
                  to={`/service/${key}/${cat.items[0]?.slug}`} 
                  key={key} 
                  className="group bg-brand-gray dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 rounded-3xl p-2 transition-all duration-300 hover:shadow-xl border border-transparent hover:border-gray-100 dark:hover:border-slate-600 flex flex-col"
                >
                   <div className="h-48 overflow-hidden rounded-2xl mb-6 relative">
                      <img 
                         src={cat.items[0]?.image} 
                         alt={cat.title} 
                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full w-8 h-8 flex items-center justify-center text-brand-blue font-bold text-xs shadow-sm">
                         0{idx + 1}
                      </div>
                   </div>
                   
                   <div className="px-4 pb-6 flex-grow">
                      <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2 group-hover:text-brand-blue transition-colors">{cat.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{cat.description}</p>
                      
                      <div className="mt-auto flex items-center text-sm font-bold text-brand-blue group-hover:gap-2 transition-all">
                         {t.common.learnMore} <ArrowRight size={16} />
                      </div>
                   </div>
                </Link>
             ))}
           </div>
        </div>
      </section>

      {/* Stats - Blue Block */}
      <section className="py-20 bg-brand-blue text-white rounded-[40px] mx-4 md:mx-10 relative overflow-hidden shadow-lg shadow-blue-900/20">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-red opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
         
         <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
               <div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold mb-2">{t.home.stats.projects}</h3>
                  <p className="text-blue-100 text-sm font-medium">{t.home.stats.projectsLabel}</p>
               </div>
               <div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold mb-2">{t.home.stats.years}</h3>
                  <p className="text-blue-100 text-sm font-medium">{t.home.stats.yearsLabel}</p>
               </div>
               <div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold mb-2">{t.home.stats.guests}</h3>
                  <p className="text-blue-100 text-sm font-medium">{t.home.stats.guestsLabel}</p>
               </div>
               <div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold mb-2">{t.home.stats.support}</h3>
                  <p className="text-blue-100 text-sm font-medium">{t.home.stats.supportLabel}</p>
               </div>
            </div>
         </div>
      </section>

      {/* Portfolio - Grid */}
      <section id="portfolio" className="py-24 bg-brand-gray dark:bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
             <div>
                <span className="text-brand-red font-bold uppercase tracking-widest text-xs mb-2 block">{t.home.portfolioTitle}</span>
                <h2 className="text-4xl font-serif text-brand-dark dark:text-white">{t.home.portfolioSubtitle}</h2>
             </div>
             <Button variant="outline" className="dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">{t.common.viewAll}</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PortfolioCard 
              title="Tech Summit 2024" 
              category="Conference" 
              image="https://images.unsplash.com/photo-1540575467063-17e6fc48cf44?auto=format&fit=crop&q=80" 
            />
            <PortfolioCard 
              title="Gazprom Neft Rafting" 
              category="Teambuilding" 
              image="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80" 
            />
            <PortfolioCard 
              title="Royal Wedding In Italy" 
              category="Private" 
              image="https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&q=80" 
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-white dark:bg-slate-900/50 relative">
         <div className="container mx-auto px-6">
            <div className="bg-brand-dark rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue opacity-20 rounded-full blur-[100px]" />

                <div className="relative z-10 max-w-2xl mx-auto">
                   <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">{t.home.ctaTitle}</h2>
                   <p className="text-gray-400 text-lg mb-10">
                      {t.home.ctaDesc}
                   </p>
                   <Button variant="blue" size="lg" className="shadow-lg shadow-blue-500/20 scale-110" onClick={toggleQuiz}>
                      {t.common.calculateBudget}
                   </Button>
                </div>
            </div>
         </div>
      </section>
    </>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<'ru' | 'en'>(DEFAULT_LANG as 'ru');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <HashRouter>
      <Layout lang={lang} setLang={setLang} toggleQuiz={() => setIsQuizOpen(true)} isDark={isDark} toggleDark={() => setIsDark(!isDark)}>
        <Routes>
          <Route path="/" element={<HomePage lang={lang} t={translations[lang]} toggleQuiz={() => setIsQuizOpen(true)} />} />
          <Route path="/service/:category/:slug" element={<ServicePage lang={lang} />} />
        </Routes>
      </Layout>
      <EventQuiz isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} lang={lang} />
    </HashRouter>
  );
};

export default App;
