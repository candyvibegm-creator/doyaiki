import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 px-8 py-6 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold font-serif tracking-tighter">
          DOYAIKI.
        </div>
        
        <div className="hidden md:flex gap-8">
           {['About', 'Skills', 'Portfolio', 'Contact'].map((item) => (
             <button 
               key={item}
               onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth'})}
               className="text-sm uppercase tracking-widest text-gray-300 hover:text-white transition-colors relative group"
             >
               {item}
               <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
             </button>
           ))}
        </div>
      </div>
    </motion.nav>
  );
};