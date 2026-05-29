import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import imgDeployDash from '../assets/deployDash-landing.png';
import imgZesto from '../assets/zesto-landing.png';
import imgSpace from '../assets/space-landing.png';
import imgNetflixGPT from '../assets/netflixGpt-home.png';
import aura_clinic from '../assets/aura_clinic.png';

const projects = [
  {
    id: 1,
    title: 'NetflixGPT',
    category: 'AI Cinematographic Discovery',
    description: 'NetflixGPT blends a premium streaming interface with LLMs. By integrating AI into the search experience, it moves to intent-based movie recommendations for highly personalized curation.',
    image: imgNetflixGPT,
    size: 'lg',
    yOffset: 20,
    github: 'https://github.com/emtpy-main/Netflix-gpt',
    demo: 'https://netflix-gpt-psi-lilac.vercel.app/browse',
    techStack: ['React', 'Redux Toolkit', 'OpenAI API', 'TMDB API', 'Tailwind CSS']
  },
  {
    id: 2,
    title: 'Aura Clinic',
    category: 'Patient Appointment Management System',
    description: 'A digital healthcare scheduling node. Seamlessly connect patients with medical specialists, manage clinic capacity, and prevent reservation conflicts.',
    image: aura_clinic,
    size: 'lg',
    yOffset: 20,
    github: 'https://github.com/emtpy-main/Aura-clinic-Patient-Appointment-Book-system',
    demo: 'https://aura-clinic-patient-appointment-boo.vercel.app/',
    techStack: ['React', 'Redux Icon', 'Express', 'MongoDB', 'Tailwind CSS']
  },

  {
    id: 3,
    title: 'Zesto',
    category: 'Microservices Food Delivery',
    description: 'Zesto is a high-scale food delivery platform engineered with a modular microservices architecture, managing a complex three-tier ecosystem of customers, sellers, and riders.',
    image: imgZesto,
    size: 'md',
    yOffset: 40,
    github: 'https://github.com/emtpy-main/zesto',
    demo: '#',
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'RabbitMQ', 'Socket.io', 'Docker']
  },

  {
    id: 4,
    title: 'Space',
    category: 'WebRTC Communication',
    description: 'Space is a modular communication platform designed for seamless real-time interaction. It leverages cutting-edge web protocols for text messaging and high-quality peer-to-peer video conferencing.',
    image: imgSpace,
    size: 'lg',
    yOffset: 60,
    github: 'https://github.com/emtpy-main/space_frontend',
    demo: '#',
    techStack: ['React', 'Socket.io', 'WebRTC', 'Tailwind CSS', 'Node.js']
  },
  {
    id: 5,
    title: 'BetterLoop',
    category: 'Intelligent Recovery System',
    description: 'BetterLoop is a sophisticated wellness platform that utilizes behavioral analysis to provide personalized recovery plans, dynamically modifying plans based on daily logs and progress.',
    image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop',
    size: 'md',
    yOffset: -20,
    github: 'https://github.com/muditkumarsingh/betterLoop2.0',
    demo: '#',
    techStack: ['React', 'Redux', 'Node.js', 'MongoDB', 'Framer Motion']
  },
  {
    id: 6,
    title: 'DeployDash',
    category: 'Agentic DevOps Tool',
    description: 'DeployDash is an intelligent "Agentic DevOps" tool designed to bridge the gap between development and deployment. It automates the heavy lifting of infrastructure by generating optimized Docker images and deployment hooks on the fly.',
    image: imgDeployDash,
    size: 'lg',
    yOffset: 0,
    github: 'https://github.com/emtpy-main/deployDash',
    demo: '#',
    techStack: ['Node.js', 'Docker API', 'Shell Scripting', 'React', 'Tailwind CSS']
  },
];

export default function ProjectShowcase() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="relative w-full py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-screen-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-20 text-white/90"
        >
          SELECTED <span className="text-crimson">WORKS</span>
        </motion.h2>

        <div className="flex flex-col gap-24 md:gap-32 mt-12">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                className={`relative flex flex-col items-center w-full min-h-[400px] ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {/* Image Section */}
                <motion.div
                  className={`relative w-full md:absolute md:w-[60%] h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl ${isEven ? 'md:right-0' : 'md:left-0'}`}
                >
                  <motion.div
                    className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${project.image})`,
                      y: useTransform(scrollYProgress, [0, 1], [-60, 60])
                    }}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  <div className="absolute inset-0 bg-black/30 hover:bg-black/10 transition-colors duration-500 z-10" />
                </motion.div>

                {/* Content Section */}
                <motion.div
                  className={`relative z-10 w-[95%] md:w-[48%] mt-[-40px] md:mt-0 py-8 md:py-12 ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-[#050508]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <motion.p className="text-crimson text-xs md:text-sm tracking-widest uppercase mb-2 font-medium">
                      {project.category}
                    </motion.p>
                    <motion.h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-4 text-white">
                      {project.title}
                    </motion.h3>
                    <div className="w-12 h-[1px] bg-crimson mb-4" />
                    <motion.p className="text-zinc-300 mb-6 leading-relaxed text-sm md:text-base">
                      {project.description}
                    </motion.p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map(tech => (
                        <span key={tech} className="px-3 py-1 text-[10px] md:text-xs font-medium bg-white/5 border border-white/10 rounded-full text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4 items-center">
                      <a href={project.github} target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-crimson hover:text-white transition-colors duration-300 text-zinc-300 border border-white/10">
                        <FiGithub size={18} />
                      </a>
                      <a href={project.demo} target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-crimson hover:text-white transition-colors duration-300 text-zinc-300 border border-white/10">
                        <FiExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </motion.div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
