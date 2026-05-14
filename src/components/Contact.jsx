import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub } from 'react-icons/fi';

const contactInfo = [
  {
    icon: <FiMail />,
    label: "Email",
    value: "singhpratik2210@gmail.com",
    link: "mailto:singhpratik2210@gmail.com"
  },
  {
    icon: <FiPhone />,
    label: "Phone",
    value: "+91 8178991328",
    link: "tel:+918178991328"
  },
  {
    icon: <FiLinkedin />,
    label: "LinkedIn",
    value: "empty-main",
    link: "https://www.linkedin.com/in/empty-main/"
  },
  {
    icon: <FiGithub />,
    label: "GitHub",
    value: "emtpy-main",
    link: "https://github.com/emtpy-main"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="relative w-full py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-crimson/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-screen-xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-16">
          
          {/* Left: Call to Action */}
          <div className="flex-1 text-center lg:text-left">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-crimson font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
            >
              Contact
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-white leading-none"
            >
              LET'S <br /> <span className="text-crimson">CONNECT.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-zinc-400 text-base md:text-lg font-light max-w-md mb-8"
            >
              Have a project in mind or just want to discuss tech? I'm always open to new opportunities.
            </motion.p>

            <motion.a 
              href="mailto:singhpratik2210@gmail.com"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              viewport={{ once: true }}
              className="px-8 py-4 bg-crimson text-white font-black tracking-widest uppercase rounded-full shadow-[0_0_20px_rgba(226,55,68,0.2)] hover:shadow-[0_0_40px_rgba(226,55,68,0.4)] transition-all inline-block text-sm"
            >
              Drop a Message
            </motion.a>
          </div>

          {/* Right: Contact Cards */}
          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, borderColor: "rgba(226, 55, 68, 0.4)" }}
                className="group p-6 rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-3xl transition-all flex flex-col justify-between min-h-[160px]"
              >
                <div className="text-2xl text-crimson mb-4 bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-crimson group-hover:text-white transition-all">
                  {info.icon}
                </div>
                <div>
                  <h4 className="text-zinc-500 text-[10px] font-black tracking-widest uppercase mb-1">{info.label}</h4>
                  <p className="text-white font-bold text-base break-all group-hover:text-crimson transition-colors">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
