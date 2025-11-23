import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowDown, Code, Database, Terminal, Cpu } from 'lucide-react';
import { WaterButton } from './WaterButton';

export const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth) - 0.5;
    const y = (clientY / innerHeight) - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const xSpring = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const ySpring = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const moveX = useTransform(xSpring, [-0.5, 0.5], [15, -15]);
  const moveY = useTransform(ySpring, [-0.5, 0.5], [15, -15]);
  const moveXReverse = useTransform(xSpring, [-0.5, 0.5], [-15, 15]);
  const moveYReverse = useTransform(ySpring, [-0.5, 0.5], [-15, 15]);

  const USER_IMAGE = "https://i.ibb.co.com/jvZvnJcy/Whats-App-Image-2025-11-09-at-23-44-09-7e53ab44.jpg"; 

  return (
    <section 
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background pt-20 px-4"
    >
      {/* Dynamic Background Grid Lines */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
         <div className="absolute top-0 left-[15%] w-[1px] h-full bg-white"></div>
         <div className="absolute top-0 right-[35%] w-[1px] h-full bg-white"></div>
         <div className="absolute top-[20%] w-full h-[1px] bg-white"></div>
         <div className="absolute bottom-[20%] w-full h-[1px] bg-white"></div>
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 h-full">
        
        {/* Left 'Logic' Stats Column - Hidden on Mobile */}
        <motion.div 
            style={{ x: moveXReverse, y: moveYReverse }}
            className="hidden lg:flex flex-col justify-center items-start gap-12 col-span-1 text-gray-600 h-full border-l border-white/5 pl-6"
        >
            <div className="flex flex-col gap-2 group cursor-default">
                <Terminal size={20} className="text-gray-500 group-hover:text-white transition-colors duration-300" />
                <span className="text-[10px] font-mono tracking-widest uppercase writing-vertical-lr opacity-50 group-hover:opacity-100 transition-opacity">Command</span>
            </div>
            <div className="flex flex-col gap-2 group cursor-default">
                <Database size={20} className="text-gray-500 group-hover:text-white transition-colors duration-300" />
                <span className="text-[10px] font-mono tracking-widest uppercase opacity-50 group-hover:opacity-100 transition-opacity">Data</span>
            </div>
            <div className="flex flex-col gap-2 group cursor-default">
                <Cpu size={20} className="text-gray-500 group-hover:text-white transition-colors duration-300" />
                <span className="text-[10px] font-mono tracking-widest uppercase opacity-50 group-hover:opacity-100 transition-opacity">Logic</span>
            </div>
        </motion.div>

        {/* Text Content */}
        <motion.div 
          style={{ x: moveX, y: moveY }}
          className="col-span-1 lg:col-span-6 flex flex-col justify-center text-center lg:text-left pt-10 lg:pt-0"
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center lg:justify-start gap-3 mb-6"
          >
            <div className="h-[1px] w-8 bg-white/40"></div>
            <span className="text-xs font-mono text-white/60 tracking-[0.2em] uppercase">System Online</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold font-serif leading-[0.9] mb-8 text-white mix-blend-difference"
          >
            DOY<br/>AIKI
            <span className="text-2xl md:text-4xl lg:text-5xl align-top text-transparent bg-clip-text bg-gradient-to-tr from-gray-400 to-white">.DEV</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-gray-400 max-w-lg mx-auto lg:mx-0 mb-10 text-lg font-light leading-relaxed font-sans"
          >
            <span className="text-white font-medium">Full Stack Architect</span> specialized in building minimalistic, high-performance logic systems and advanced e-commerce solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <WaterButton onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth'})}>
              View Projects
            </WaterButton>
            <WaterButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
              Initialize Chat
            </WaterButton>
          </motion.div>
        </motion.div>

        {/* Dynamic Image Container */}
        <div className="col-span-1 lg:col-span-5 relative h-[400px] md:h-[500px] lg:h-[700px] w-full flex items-center justify-center">
             
             {/* Rotating Logic Rings */}
             <motion.div 
                style={{ x: moveXReverse, y: moveYReverse }}
                className="absolute inset-0 flex items-center justify-center z-0"
             >
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-white/5 rounded-full border-dashed"
                />
                <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute w-[200px] h-[200px] md:w-[350px] md:h-[350px] border border-white/10 rounded-full"
                />
             </motion.div>

             {/* The Image */}
             <motion.div 
                style={{ x: moveX, y: moveY }}
                className="relative z-10 w-64 h-80 md:w-80 md:h-[450px] lg:w-[400px] lg:h-[550px]"
             >
                <div className="absolute inset-0 border-2 border-white/10 translate-x-4 translate-y-4 rounded-xl"></div>
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl bg-surface">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent z-20"></div>
                   
                   <img 
                      src={USER_IMAGE} 
                      alt="Doyaiki" 
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop";
                      }}
                    />

                    {/* Tech Data Overlay */}
                    <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent">
                        <div className="flex justify-between items-end border-b border-white/20 pb-2">
                             <div>
                                <p className="text-[10px] text-gray-400 font-mono mb-1">IDENTITY</p>
                                <p className="text-sm text-white font-bold tracking-wider">DOYAIKI</p>
                             </div>
                             <div className="text-right">
                                <p className="text-[10px] text-gray-400 font-mono mb-1">STATUS</p>
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    <span className="text-xs text-white">ONLINE</span>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
             </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
};