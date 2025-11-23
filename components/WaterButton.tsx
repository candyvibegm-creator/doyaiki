import React from 'react';
import { motion } from 'framer-motion';

interface WaterButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const WaterButton: React.FC<WaterButtonProps> = ({ children, onClick, className = "", type = "button" }) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`relative px-8 py-3 rounded-full border border-white/30 overflow-hidden group bg-transparent text-white font-semibold tracking-wider uppercase text-sm ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* The Water Fill Effect */}
      <span className="absolute inset-0 w-full h-full bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out rounded-full" />
      
      {/* Text Content */}
      <span className="relative z-10 group-hover:text-black transition-colors duration-500 ease-out flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};