"use client";

import Image from 'next/image';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { slideInFromLeft, slideInFromRight } from '@/lib/animations';
import { withBasePath } from '@/lib/site-path';

interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  description: string;
}

const educations: EducationItem[] = [
  {
    institution: 'Virtual University of Pakistan',
    degree: 'Bachelor of Science (BS)',
    field: 'Computer Science',
    period: 'Apr 2025 - Apr 2029',
    description:
      'Current undergraduate program in Computer Science with focus on computer science and computational thinking. Resume snapshot indicates CGPA: 3.75.',
  },
  {
    institution: 'Government Graduate College Samanabad Faisalabad',
    degree: 'ICS',
    field: 'Physics',
    period: 'Sep 2021 - Sep 2023',
    description:
      'Completed intermediate studies with a strong foundation in physics and analytical reasoning.',
  },
];

function EducationCard({ education, reverse }: { education: EducationItem; reverse: boolean }) {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 relative group`}>
      <motion.div
        className="order-2 md:order-none flex-1 group relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reverse ? slideInFromRight : slideInFromLeft}
      >
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-orange-500/50 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(251,146,60,0.06)] text-left">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-semibold rounded-full">
              {education.period}
            </span>
          </div>
          <div className={`flex ${reverse ? 'md:flex-row' : 'md:flex-row-reverse'} items-start gap-4 mb-4`}>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center flex-shrink-0">
              {education.institution === 'Virtual University of Pakistan' ? (
                <Image
                  src={withBasePath('/vu.png')}
                  alt="Virtual University of Pakistan"
                  width={48}
                  height={48}
                  className="h-full w-full rounded-full object-contain p-0.5"
                />
              ) : education.institution === 'Government Graduate College Samanabad Faisalabad' ? (
                <Image
                  src={withBasePath('/College.jfif')}
                  alt="Government Graduate College Samanabad Faisalabad"
                  width={48}
                  height={48}
                  className="h-full w-full rounded-full object-contain p-1"
                />
              ) : (
                <GraduationCap className="text-white" size={24} />
              )}
            </div>
            <div className={`text-left ${reverse ? 'md:text-left' : 'md:text-right'}`}>
              <h3 className="text-xl font-bold text-white mb-1">{education.institution}</h3>
              <h4 className="text-lg text-blue-500 mb-1">
                {education.degree} - {education.field}
              </h4>
            </div>
          </div>
          <p className="text-gray-300">{education.description}</p>
        </div>
        <div className="absolute inset-x-6 -bottom-6 h-6 bg-black/20 blur-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/28 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </motion.div>

      <div className="order-1 md:order-none flex items-start md:items-center">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-orange-500 to-blue-500 ring-4 ring-orange-500/20"></div>
          <div className="w-0.5 h-full bg-gradient-to-b from-orange-500/50 to-transparent md:h-48"></div>
        </div>
      </div>

      <div className="hidden md:block md:flex-1"></div>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Education
        </h2>

        <div className="space-y-8">
          {educations.map((education, index) => (
            <EducationCard key={education.institution} education={education} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
