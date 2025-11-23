import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from '../types';

const skills: Skill[] = [
  // Frontend
  { name: "HTML", level: 98, category: 'Frontend' },
  { name: "CSS", level: 95, category: 'Frontend' },
  { name: "Bootstrap 4, 5", level: 95, category: 'Frontend' },
  { name: "JavaScript", level: 92, category: 'Frontend' },
  { name: "React.js", level: 90, category: 'Frontend' },
  { name: "Next.js", level: 88, category: 'Frontend' },
  
  // CMS
  { name: "WordPress", level: 95, category: 'CMS' },
  { name: "Wix", level: 85, category: 'CMS' },
  { name: "Shopify", level: 90, category: 'CMS' },

  // Backend
  { name: "Node.js", level: 85, category: 'Backend' },
  { name: "MySQL", level: 82, category: 'Backend' },
  { name: "PHP", level: 80, category: 'Backend' },
  { name: "MongoDB", level: 85, category: 'Backend' },
  { name: "Python (Basic)", level: 60, category: 'Backend' },
];

const ProgressBar: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium tracking-widest uppercase text-gray-300">{skill.name}</span>
        <span className="text-xs text-gray-500 font-mono">{skill.level}%</span>
      </div>
      <div className="h-[2px] w-full bg-zinc-900 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
          className="h-full bg-white"
        />
      </div>
    </div>
  );
};

export const Skills: React.FC = () => {
  const frontendSkills = skills.filter(s => s.category === 'Frontend');
  const cmsSkills = skills.filter(s => s.category === 'CMS');
  const backendSkills = skills.filter(s => s.category === 'Backend');

  return (
    <section className="py-24 bg-surface relative" id="skills">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="mb-20 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">
            Technical Arsenal
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg font-light">
            A comprehensive toolkit refined over 8 years of hands-on experience in building scalable web solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Frontend Column */}
          <div>
            <h3 className="text-xl font-bold mb-10 text-white flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              Frontend
            </h3>
            {frontendSkills.map((skill, idx) => (
              <ProgressBar key={skill.name} skill={skill} index={idx} />
            ))}
          </div>

          {/* CMS Column */}
          <div>
            <h3 className="text-xl font-bold mb-10 text-white flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              CMS
            </h3>
            {cmsSkills.map((skill, idx) => (
              <ProgressBar key={skill.name} skill={skill} index={idx} />
            ))}
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 p-8 bg-black/40 border border-white/5 backdrop-blur-sm"
            >
              <h4 className="text-white font-serif text-xl mb-3">E-Commerce Specialist</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Expert in developing complete E-commerce websites with advanced functions, payment gateway integrations, and custom inventory management systems.
              </p>
            </motion.div>
          </div>

           {/* Backend Column */}
           <div>
            <h3 className="text-xl font-bold mb-10 text-white flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              Backend
            </h3>
            {backendSkills.map((skill, idx) => (
              <ProgressBar key={skill.name} skill={skill} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};