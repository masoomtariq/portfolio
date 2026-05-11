"use client";

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
}

import { motion } from 'motion/react';
import { slideInFromLeft, slideInFromRight } from '@/lib/animations';

const experiences: ExperienceItem[] = [
  {
    company: 'Arch Technologies',
    position: 'Generative AI Intern',
    period: 'Feb 2026 - Apr 2026 (3 mos)',
    description: 'Internship role based in Lahore, Punjab, Pakistan (Remote).',
    responsibilities: [
      'Worked on generative AI initiatives during internship tenure',
      'Collaborated remotely with the engineering team on AI tasks',
      'LinkedIn note: helped me get this job',
    ],
  },
  {
    company: 'insite.life',
    position: 'Product Builder Intern',
    period: 'Jan 2026 - Mar 2026 (3 mos)',
    description: 'Internship role in London Area, United Kingdom (Remote).',
    responsibilities: [
      'Contributed to product development during internship period',
      'Worked remotely with distributed team members',
      'Supported iterative product improvements and delivery',
    ],
  },
  {
    company: 'Company not visible in provided screenshot',
    position: 'Python Developer',
    period: 'Feb 2026',
    description: 'Role title and month were visible in the provided experience screenshot.',
    responsibilities: [
      'Additional role details were not visible in the provided image',
    ],
  },
];

function ExperienceCard({ experience, reverse }: { experience: ExperienceItem; reverse: boolean }) {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 relative group`}>
      <motion.div
        className="order-2 md:order-none flex-1 group relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reverse ? slideInFromRight : slideInFromLeft}
      >
        <div className={`bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(59,130,246,0.06)] text-left ${reverse ? 'md:text-left' : 'md:text-right'}`}>
          <h3 className="text-2xl font-bold text-white mb-2">{experience.position}</h3>
          <h4 className="text-lg text-blue-500 mb-2">{experience.company}</h4>
          <p className="text-sm text-gray-400 mb-3">{experience.period}</p>
          <p className="text-gray-300 mb-4">{experience.description}</p>
          <ul className={`space-y-2 text-left ${reverse ? 'md:text-left' : 'md:text-right'}`}>
            {experience.responsibilities.map((resp, idx) => (
              <li key={idx} className="text-sm text-gray-400">
                {resp}
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute inset-x-6 -bottom-6 h-6 bg-black/20 blur-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/28 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </motion.div>

      <div className="order-1 md:order-none flex items-start md:items-center">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 ring-4 ring-blue-500/20"></div>
          <div className="w-0.5 h-full bg-gradient-to-b from-blue-500/50 to-transparent md:h-48"></div>
        </div>
      </div>

      <div className="hidden md:block md:flex-1"></div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.company} experience={experience} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
