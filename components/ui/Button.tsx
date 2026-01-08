import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'red' | 'ghost' | 'gold' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', children, className = '', ...props }) => {
  const baseStyle = "inline-flex items-center justify-center font-sans font-bold tracking-wide transition-all duration-300 rounded-full disabled:opacity-50 disabled:cursor-not-allowed shadow-sm";
  
  const variants = {
    primary: "bg-brand-dark text-white hover:bg-gray-800 border border-transparent hover:shadow-lg",
    blue: "bg-brand-blue text-white hover:bg-blue-700 border border-transparent hover:shadow-glow",
    outline: "bg-transparent border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white",
    red: "bg-brand-red text-white hover:bg-red-700 border border-transparent hover:shadow-lg",
    ghost: "bg-transparent text-gray-600 hover:text-brand-blue hover:bg-brand-blue-light shadow-none",
    gold: "bg-amber-400 text-brand-dark hover:bg-amber-500 border border-transparent" // Kept for legacy support if needed, but updated style
  };

  const sizes = {
    sm: "px-6 py-2 text-xs",
    md: "px-8 py-3 text-sm",
    lg: "px-10 py-4 text-base"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};