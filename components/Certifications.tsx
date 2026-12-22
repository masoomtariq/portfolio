"use client";

import Image from 'next/image';
import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { slideInFromLeft, slideInFromRight } from '@/lib/animations';
import { withBasePath } from '@/lib/site-path';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialId: string;
  verifyUrl: string;
  imageSrc: string;
}

const certifications: Certification[] = [
  {
    title: 'Python for Data Science, AI & Development',
    issuer: 'Coursera',
    date: 'Online Certification',
    description:
      'Completed foundational understanding to proficiency in Python libraries such as pandas and numpy, as well as Python development coursework covering data structures, web scraping, and database management.',
    credentialId: 'COURSERA-PDSAID',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/K53DH18T40JM',
    imageSrc: '/py4ds.jpeg',
  },
  {
    title: 'IBM AI Engineering Professional Certificate',
    issuer: 'Coursera',
    date: 'Online Professional Certificate',
    description:
      'Learned the fundamentals of AI, machine learning, and generative AI with practical experience in building generative AI applications and AI agents using RAG workflows.',
    credentialId: 'COURSERA-IBM-AI-ENG',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/SENFDD9C1PZU',
    imageSrc: '/AI_Eng.jpeg',
  },
  {
    title: 'DevOps and Software Engineering Workflows',
    issuer: 'Coursera',
    date: 'Online Certification',
    description:
      'Covered modern development tools, process best practices, and technologies. Includes DevOps methodologies such as agile development, behavior and test-driven development, and CI/CD workflows.',
    credentialId: 'COURSERA-DEVOPS-SE',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/GTPCU96ZS6BF',
    imageSrc: '/IBM_devops_Soft.jpeg',
  },
];

function CertificationCard({ certification, reverse }: { certification: Certification; reverse: boolean }) {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center mb-20`}>
      <div className="w-full md:hidden">
        <h3 className="text-2xl font-bold text-white mb-1">{certification.title}</h3>
      </div>

      <motion.div
        className="order-1 lg:order-none flex-1 w-full group relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reverse ? slideInFromRight : slideInFromLeft}
      >
        <div className="relative w-full h-48 sm:h-56 md:h-64 lg:h-80 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-orange-500/20 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
          <Image
            src={withBasePath(certification.imageSrc)}
            alt={certification.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/36 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute left-4 right-4 -bottom-6 h-6 bg-black/20 blur-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
        </div>
      </motion.div>

      <motion.div
        className="order-2 lg:order-none flex-1 space-y-4 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reverse ? slideInFromLeft : slideInFromRight}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <Award className="text-orange-500" size={20} />
          </div>
          <div>
            <h3 className="hidden text-2xl font-bold text-white mb-1 md:block">{certification.title}</h3>
            <p className="text-blue-500">{certification.issuer}</p>
            <p className="text-sm text-gray-400">{certification.date}</p>
          </div>
        </div>

        <p className="text-gray-400 leading-relaxed">{certification.description}</p>

        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="text-sm text-gray-400">Credential ID</p>
          <p className="text-white font-mono">{certification.credentialId}</p>
        </div>

        <div className="pt-4">
          <a
            href={certification.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-500 hover:to-rose-400 text-white rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
          >
            <ExternalLink size={18} />
            Verify
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Certifications
        </h2>

        {certifications.map((certification, index) => (
          <CertificationCard key={certification.credentialId} certification={certification} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
