import React from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiTailwindcss, SiFramer, SiVite } from 'react-icons/si';

const floatingAnimation = {
  animate: {
    y: [0, -15, 0],
  },
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const orbitVariants = {
  animate: {
    rotate: 360,
  },
  transition: {
    duration: 30,
    repeat: Infinity,
    ease: "linear"
  }
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Mesh Background is handled globally, but we can add some localized glows if needed */}
      <div className="z-10 flex flex-col items-center justify-center text-center px-6">

        {/* Main 3D-like Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          <h1 className="text-[5rem] md:text-[8rem] lg:text-[11rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-2xl leading-[0.85]">
            PRATIK
          </h1>
          <h1 className="text-[5rem] md:text-[8rem] lg:text-[11rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-t from-crimson to-crimson/40 drop-shadow-lg leading-[0.85]">
            SINGH.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-4 text-zinc-400 font-bold tracking-[0.3em] uppercase text-sm md:text-base z-10 max-w-3xl mx-auto"
        >
          <span>Full-Stack</span>
          <span className="text-crimson/50">•</span>
          <span>MERN Stack</span>
          <span className="text-crimson/50">•</span>
          <span>Microservices</span>
          <span className="text-crimson/50">•</span>
          <span>System Design</span>
          <span className="text-crimson/50">•</span>
          <span>Thinker</span>
        </motion.div>

        {/* Orbiting Tech Stack */}
        <motion.div
          className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10"
          variants={orbitVariants}
          animate="animate"
          transition={orbitVariants.transition}
        >
          <div className="relative w-[350px] h-[350px] md:w-[700px] md:h-[700px] rounded-full border border-white/5 border-dashed opacity-50">

            {/* React Icon */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-400 text-4xl"
              style={{ rotate: -360 }} // Counter-rotate so the icon stays upright
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <motion.div variants={floatingAnimation} animate="animate" transition={{ ...floatingAnimation.transition, delay: 0 }}>
                <SiReact />
              </motion.div>
            </motion.div>

            {/* Tailwind Icon */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-cyan-300 text-4xl"
              style={{ rotate: -360 }}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <motion.div variants={floatingAnimation} animate="animate" transition={{ ...floatingAnimation.transition, delay: 1.5 }}>
                <SiTailwindcss />
              </motion.div>
            </motion.div>

            {/* Framer Icon */}
            <motion.div
              className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 text-white text-4xl"
              style={{ rotate: -360 }}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <motion.div variants={floatingAnimation} animate="animate" transition={{ ...floatingAnimation.transition, delay: 3 }}>
                <SiFramer />
              </motion.div>
            </motion.div>

            {/* Vite Icon */}
            <motion.div
              className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 text-purple-400 text-4xl"
              style={{ rotate: -360 }}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <motion.div variants={floatingAnimation} animate="animate" transition={{ ...floatingAnimation.transition, delay: 4.5 }}>
                <SiVite />
              </motion.div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
