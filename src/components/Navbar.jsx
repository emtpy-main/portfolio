import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#030305]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#hero" className="text-xl font-bold tracking-widest text-white">
          PRATIK<span className="text-crimson">.</span>
        </a>
        
        <div className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide">
          <a href="#about" className="text-zinc-400 hover:text-white transition-colors">ABOUT</a>
          <a href="#skills" className="text-zinc-400 hover:text-white transition-colors">SKILLS</a>
          <a href="#projects" className="text-zinc-400 hover:text-white transition-colors">PROJECTS</a>
          <a href="#contact" className="px-5 py-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors backdrop-blur-sm">
            Say Hello!
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
