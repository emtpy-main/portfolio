import React from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiCodechef, SiGithub } from 'react-icons/si';
import { HiDocumentText } from "react-icons/hi2";
const education = [
  {
    year: "2018 - 2019",
    title: "10th Grade (RBSE)",
    result: "91%",
    institution: "Secondary Schooling"
  },
  {
    year: "2020 - 2021",
    title: "12th Grade (RBSE)",
    result: "90.0%",
    institution: "Higher Secondary Schooling"
  },
  {
    year: "2021 - 2025",
    title: "B.Tech (CSE)",
    result: "8.57 CGPA",
    institution: "ABES Engineering College"
  }
];

const profiles = [
  {
    name: "LeetCode",
    icon: <SiLeetcode className="text-[#FFA116]" />,
    link: "https://leetcode.com/u/empty_main/",
    stat: "Knight (1850+)"
  },
  {
    name: "CodeChef",
    icon: <SiCodechef className="text-[#5B4638]" />,
    link: "https://www.codechef.com/users/empty_main",
    stat: "2-Star"
  },
  {
    name: "GitHub",
    icon: <SiGithub className="text-white" />,
    link: "https://github.com/emtpy-main",
    stat: "Open Source"
  }, {
    name: "Resume",
    icon: <HiDocumentText className="text-blue-400" />,
    link: "/Pratik_Resume(hwi).pdf",
    stat: "PDF",
    download: "Pratik_Singh_Resume.pdf"
  }
];

export default function About() {
  return (

    <section id="about" className="relative w-full py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

        {/* Left Column: Details & Education */}
        <div className="flex-[1.5]">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white/90"
          >
            ABOUT <span className="text-crimson">ME</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-zinc-300 text-lg font-light leading-relaxed mb-12"
          >
            <p>
              I am Pratik Singh, a Full-Stack Software Engineer specializing in the MERN stack. I build modern, aesthetically driven applications using React, Framer Motion, and Tailwind CSS, while engineering robust backends with Node.js and microservices.
            </p>
          </motion.div>

          {/* Education Journey */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-6 tracking-widest border-l-4 border-crimson pl-4">
              EDUCATION JOURNEY
            </h3>

            <div className="relative flex flex-col md:flex-row gap-8 md:gap-4 ml-0">
              {/* Horizontal Line for Desktop */}
              <div className="absolute top-2 left-0 w-full h-[1px] bg-white/10 hidden md:block" />

              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex-1"
                >
                  {/* Point for desktop */}
                  <div className="hidden md:block absolute -top-[5px] left-0 w-3 h-3 rounded-full bg-crimson shadow-[0_0_8px_rgba(226,55,68,0.5)] z-10" />

                  <div className="md:pt-6">
                    <span className="text-crimson text-xs font-medium">{item.year}</span>
                    <h4 className="text-base font-bold text-white mt-1 leading-tight">{item.title}</h4>
                    <p className="text-zinc-400 text-xs mt-1">{item.institution}</p>
                    <div className="mt-3 inline-block px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-crimson font-bold text-xs">
                      {item.result}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Profiles */}
        <div className="flex-1 space-y-6">
          <h3 className="text-xl font-bold text-white mb-6 tracking-widest border-l-4 border-crimson pl-4">
            PROFILES
          </h3>

          <div className="flex flex-wrap gap-6">
            {profiles.map((profile, index) => (
              <motion.a
                key={index}
                href={profile.link}
                target="_blank"
                rel="noreferrer"
                download={profile.download}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(226, 55, 68, 0.15)", borderColor: "rgba(226, 55, 68, 0.4)" }}
                className="flex items-center gap-5 px-6 py-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all group min-w-[180px]"
              >
                <div className="text-3xl group-hover:scale-110 transition-transform">
                  {profile.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white leading-tight">{profile.name}</h4>
                  <p className="text-crimson font-medium text-xs mt-1">{profile.stat}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Additional Visual Element */}
          <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-crimson/10 to-transparent backdrop-blur-xl relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-6xl opacity-5 font-black italic">PRATIK</div>
            <p className="text-zinc-300 italic text-sm leading-relaxed">
              "Pushing boundaries at the intersection of engineering and design."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
