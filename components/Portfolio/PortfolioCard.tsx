import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioProps {
  image: string;
  title: string;
  category: string;
}

export const PortfolioCard: React.FC<PortfolioProps> = ({ image, title, category }) => {
  return (
    <motion.div 
      className="group relative h-[420px] w-full overflow-hidden cursor-pointer rounded-3xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-8">
        <div className="flex justify-between items-end">
           <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
             <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3 inline-block">
               {category}
             </span>
             <h3 className="text-2xl font-serif text-white leading-tight">
               {title}
             </h3>
           </div>
           
           <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-dark opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-lg">
              <ArrowUpRight size={20} />
           </div>
        </div>
      </div>
    </motion.div>
  );
};