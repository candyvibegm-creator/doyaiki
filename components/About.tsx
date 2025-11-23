import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const yParallax = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section className="py-32 bg-background relative overflow-hidden" id="about">
      {/* Subtle Parallax Background Text */}
      <motion.div 
        style={{ y: yParallax }}
        className="absolute top-20 right-0 text-[15vw] font-bold text-white/[0.03] leading-none select-none pointer-events-none font-serif z-0"
      >
        EXPERIENCE
      </motion.div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start" ref={ref}>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="md:col-span-4 relative"
          >
            <div className="flex items-baseline">
              <span className="text-9xl font-bold text-white font-serif leading-none">08</span>
              <span className="text-4xl text-white font-light ml-2">+</span>
            </div>
            <p className="text-gray-400 uppercase tracking-[0.3em] mt-4 text-sm border-t border-gray-800 pt-4 inline-block">
              Years of Excellence
            </p>
          </motion.div>
          
          <div className="md:col-span-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-3xl text-white font-serif mb-8 leading-snug"
            >
              Transforming complex challenges into <span className="italic text-gray-400">elegant</span>, functional digital solutions.
            </motion.h3>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 text-lg text-gray-400 font-light leading-relaxed"
            >
              <p>
                I am Doyaiki, a seasoned Full Stack Developer with over 8 years of specialized experience in the tech industry. My passion lies in architecting robust systems that are as beautiful as they are functional.
              </p>
              <p>
                From dynamic frontend interfaces using React and Next.js to powerful backend infrastructures powered by Node.js and Python, I deliver comprehensive web solutions. I have a proven track record of creating sophisticated, high-performance E-commerce platforms that drive business growth and user engagement.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};