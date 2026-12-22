"use client";

import Image from 'next/image';
import { motion } from 'motion/react';
import { motion as fm } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, GraduationCap, Briefcase, Award } from 'lucide-react';
import { TypingAnimation } from './ui/typing-animation';
import { withBasePath } from '@/lib/site-path';

export function Hero() {
  const profileBorderFx = {
    duration: 6,
    blur: 2,
    margin: 3,
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold min-h-[180px]">
            <TypingAnimation
              words={"Hey, it's M. Masoom Tariq\nAI Engineer"}
              className="bg-gradient-to-r from-blue-400 via-blue-500 to-orange-500 bg-clip-text text-transparent"
              untypedClassName="text-gray-700"
              blinkCursor={true}
              typeSpeed={80}
              deleteSpeed={50}
              pauseDelay={2000}
              loop={true}
            />
          </h1>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
          <motion.div
            className="flex-1 space-y-4 text-left"
            initial={{ opacity: 0, y: -35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
          >
            <div className="flex items-start gap-3">
              <MapPin className="text-blue-500 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-gray-400 text-sm">Lives in</p>
                <p className="text-white">Faisalabad, Pakistan</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Briefcase className="text-orange-500 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-gray-400 text-sm">Skills</p>
                <p className="text-white">Python, Agentic AI, RAG</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <GraduationCap className="text-blue-500 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-gray-400 text-sm">Education</p>
                <p className="text-white">Bachelor in Computer Science</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative group"
            initial={{ opacity: 0, y: -45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="relative w-80 h-80 rounded-full overflow-hidden transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.05] group-hover:shadow-[0_28px_100px_rgba(0,0,0,0.45)]">
              <fm.div
                className="absolute -inset-10"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 210deg, color-mix(in srgb, var(--primary) 75%, var(--secondary) 25%) 300deg, var(--secondary) 340deg, color-mix(in srgb, var(--primary) 85%, white 15%) 360deg)',
                }}
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: profileBorderFx.duration,
                  ease: 'linear',
                  repeat: Infinity,
                }}
              />
              <div
                className="absolute inset-0 rounded-full border border-white/15"
                style={{
                  margin: `${profileBorderFx.margin}px`,
                  backdropFilter: `blur(${profileBorderFx.blur}px)`,
                  backgroundColor: 'rgba(6, 16, 29, 0.35)',
                }}
              />
              <div className="absolute inset-2 rounded-full overflow-hidden">
                <Image
                  src={withBasePath('/Profile%20image.png')}
                  alt="M. Masoom Tariq"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  priority
                />
                <div className="absolute inset-x-0 -bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute left-2 right-2 -bottom-6 h-6 bg-black/20 blur-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex-1 space-y-4 text-left"
            initial={{ opacity: 0, y: -35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <div className="flex items-start gap-3">
              <Briefcase className="text-blue-500 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-gray-400 text-sm">Experience</p>
                <p className="text-white">1+ Year in Backend Development</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="text-orange-500 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-gray-400 text-sm">Projects Done</p>
                <p className="text-white">5+ Backend Systems Crafted</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="text-blue-500 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-gray-400 text-sm">Certifications</p>
                <p className="text-white">Microsoft & IBM Certified AI Engineer</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-8 mt-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="flex gap-4">
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Contact
            </button>
            <a
              href={withBasePath('/M_Masoom_Tariq_Resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View Resume
            </a>
          </div>

          <div className="flex gap-6">
            <a
              href="https://github.com/masoomtariq"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              <Github className="text-white" size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/masoom-tariq-b0aa89291/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              <Linkedin className="text-blue-500" size={20} />
            </a>
            <a
              href="mailto:mmasoomtariq@gmail.com"
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              <Mail className="text-orange-500" size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
