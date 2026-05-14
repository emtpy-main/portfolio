import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const allSkills = [
  { name: 'React.js / Next.js', level: 95 },
  { name: 'Node.js & Express', level: 90 },
  { name: 'MongoDB', level: 85 },
  { name: 'Data Structures (DSA)', level: 88 },
  { name: 'Tailwind CSS', level: 92 },
  { name: 'Microservices', level: 85 },
  { name: 'Framer Motion', level: 88 },
  { name: 'Docker & AWS EC2', level: 80 },
  { name: 'RESTful APIs', level: 92 },
  { name: 'WebRTC & Sockets', level: 82 },
  { name: 'Redux Toolkit', level: 85 },
  { name: 'CI/CD Pipelines', level: 78 },
  { name: 'RabbitMQ', level: 80 },
  { name: 'AI API Integration', level: 85 }
];

export default function Skills() {
  const [activeSkillName, setActiveSkillName] = useState(null);

  const currentSkill = allSkills.find(s => s.name === activeSkillName);
  const circumference = 2 * Math.PI * 120; // radius = 120
  const strokeDashoffset = currentSkill 
    ? circumference - (currentSkill.level / 100) * circumference 
    : circumference;

  return (
    <section id="skills" className="relative w-full py-32 px-6 md:px-12 lg:px-24 bg-[#030305]/50 min-h-[800px] flex items-center">
      <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center gap-16 w-full">
        
        {/* Left Side: Skills Cloud */}
        <div className="flex-1 w-full">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-12 text-white/90"
          >
            CORE <span className="text-crimson">SKILLS</span>
          </motion.h2>

          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {allSkills.map((skill) => (
              <div 
                key={skill.name}
                onClick={() => setActiveSkillName(skill.name)}
                className={`px-6 py-3 rounded-2xl cursor-pointer transition-all duration-300 border backdrop-blur-md shadow-sm ${
                  skill.name === activeSkillName 
                    ? 'bg-crimson/20 border-crimson/50 text-white shadow-[0_0_20px_rgba(226,55,68,0.3)] scale-105' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-zinc-400 hover:text-white'
                }`}
              >
                <span className="text-sm md:text-base font-medium tracking-wide">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Interactive Wheel or Placeholder */}
        <div className="flex-1 w-full flex justify-center items-center h-[400px]">
          <AnimatePresence mode="wait">
            {!currentSkill ? (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="w-32 h-32 rounded-full border border-white/5 flex items-center justify-center mx-auto mb-6 bg-white/5 backdrop-blur-sm animate-pulse">
                  <div className="w-16 h-16 rounded-full bg-crimson/20 blur-xl" />
                </div>
                <p className="text-zinc-500 text-lg tracking-widest uppercase font-medium">
                  Select a skill to view proficiency
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="wheel"
                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative w-[340px] h-[340px] flex justify-center items-center"
              >
                {/* Background Circle */}
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 300 300">
                  <circle
                    cx="150"
                    cy="150"
                    r="120"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="12"
                    fill="none"
                  />
                  {/* Progress Circle */}
                  <motion.circle
                    cx="150"
                    cy="150"
                    r="120"
                    stroke="#e23744"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    style={{ strokeDasharray: circumference }}
                    className="drop-shadow-[0_0_15px_rgba(226,55,68,0.4)]"
                  />
                </svg>

                {/* Center Content */}
                <div className="absolute text-center flex flex-col items-center justify-center">
                  <motion.span 
                    key={currentSkill.level}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl font-black text-white drop-shadow-xl"
                  >
                    {currentSkill.level}%
                  </motion.span>
                  <span className="text-zinc-400 text-sm mt-3 tracking-widest uppercase font-semibold">Proficiency</span>
                </div>
                
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
