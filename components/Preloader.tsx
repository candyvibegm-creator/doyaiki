import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  
  useEffect(() => {
    // Total duration: Drop (1.2s) + Text Reveal & Read (2.3s) + Exit Buffer
    const timer = setTimeout(() => {
      onComplete();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const word = "DOYAIKI";

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
        {/* Drop Animation Container */}
        <div className="relative mb-6">
            {/* The Drop */}
            <motion.div
                initial={{ y: -600, opacity: 0, scaleY: 1.8, scaleX: 0.6 }}
                animate={{ y: 0, opacity: 1, scaleY: 1, scaleX: 1 }}
                transition={{ 
                    duration: 1.2, 
                    ease: "circIn", // Accelerates like gravity
                }}
                className="relative z-10 flex items-center justify-center"
            >
                {/* Water Drop Shape (Point pointing up) */}
                <div className="w-5 h-5 bg-white rounded-full rounded-tr-none -rotate-[135deg] shadow-[0_0_20px_rgba(255,255,255,0.5)]"></div>
            </motion.div>

            {/* The Ripple (Splash) */}
            <motion.div
                initial={{ scale: 0, opacity: 0, borderWidth: "3px" }}
                animate={{ scale: 6, opacity: [0.8, 0], borderWidth: "0px" }}
                transition={{ 
                    delay: 1.15, // Sync exactly when drop lands
                    duration: 1.5, 
                    ease: "easeOut" 
                }}
                className="absolute top-0 left-[-2px] w-6 h-6 border-white/80 rounded-full"
            />
            
            {/* Second subtle ripple */}
            <motion.div
                initial={{ scale: 0, opacity: 0, borderWidth: "1px" }}
                animate={{ scale: 4, opacity: [0.4, 0], borderWidth: "0px" }}
                transition={{ 
                    delay: 1.25, 
                    duration: 1.5, 
                    ease: "easeOut" 
                }}
                className="absolute top-0 left-[-2px] w-6 h-6 border-white/50 rounded-full"
            />
        </div>

        {/* Text Reveal Container */}
        <div className="overflow-hidden h-24 flex items-center justify-center relative z-20">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.1,
                            delayChildren: 1.3 // Start after drop lands
                        }
                    }
                }}
                className="flex gap-1 md:gap-4"
            >
                {word.split("").map((char, index) => (
                    <motion.span
                        key={index}
                        variants={{
                            hidden: { y: 150, opacity: 0 },
                            visible: { 
                                y: 0, 
                                opacity: 1,
                                transition: {
                                    type: "spring",
                                    damping: 12,
                                    stiffness: 100
                                }
                            }
                        }}
                        className="text-5xl md:text-8xl font-bold font-serif text-white tracking-widest inline-block mix-blend-difference"
                    >
                        {char}
                    </motion.span>
                ))}
            </motion.div>
        </div>
        
        {/* Decorative line loading */}
        <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 100, opacity: 1 }}
            transition={{ delay: 1.8, duration: 1, ease: "easeInOut" }}
            className="h-[2px] bg-white/30 mt-4 rounded-full"
        />

    </motion.div>
  );
};
