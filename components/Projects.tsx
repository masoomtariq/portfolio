"use client";

import Image from 'next/image';
import { motion } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';
import { slideInFromLeft, slideInFromRight } from '@/lib/animations';
import { withBasePath } from '@/lib/site-path';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageSrc?: string;
}

const projects: Project[] = [
  {
    title: 'Interactive Book with Integrated RAG Chatbot',
    description:
      'Developed an interactive textbook platform for robotics using Docusaurus and FastAPI. Integrated a RAG-based AI chatbot using Google Gemini and Qdrant to provide real-time, context-aware learning assistance and semantic search. Built a seamless React interface for conversational tutoring and automated content explanations.',
    technologies: ['FastAPI', 'Docusaurus', 'Google Gemini', 'Qdrant', 'React'],
    githubUrl: 'https://github.com/masoomtariq/Hakathon_project',
    liveUrl: 'https://robotics-liart.vercel.app/',
    imageSrc: '/robo_book.png',
  },
  {
    title: 'Document Q/A - AI-Powered Document Assistant',
    description:
      'Developed a RAG-based application for interactive querying of PDFs and text files using LangChain and Google Generative AI embeddings. Built a multi-agent workflow with LangGraph to intelligently route queries based on context relevance and document summaries. Integrated MultiQueryRetriever and hybrid model execution (Gemini and LLaMA) to deliver high-accuracy, context-aware responses while tracking performance via LangSmith.',
    technologies: ['Streamlit', 'LangChain', 'LangGraph', 'Google Gemini', 'Groq LLaMA', 'LangSmith'],
    githubUrl: 'https://github.com/masoomtariq/Document_Q-A',
    liveUrl: 'https://mock.com',
    imageSrc: '/doc_qa.png',
  },
  {
    title: 'Urdu Voice Chatbot',
    description:
      'Built a bilingual voice chatbot application enabling Urdu users to interact via voice input and audio responses. Integrated Google Gemini for context-aware responses, real-time speech recognition for Urdu language input, and GTTS for natural voice synthesis. Implemented conversation history tracking with comprehensive error handling for enhanced user experience.',
    technologies: ['Streamlit', 'Google Generative AI', 'Speech Recognition', 'GTTS'],
    githubUrl: 'https://github.com/masoomtariq/Urdu_Bot',
    liveUrl: 'https://urdu-bot.streamlit.app/',
    imageSrc: '/urdu_bot.png',
  },
];

function ProjectCard({ project, reverse }: { project: Project; reverse: boolean }) {
  return (
    <div
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center mb-20`}
    >
      <div className="w-full md:hidden">
        <h3 className="text-3xl font-bold text-white">{project.title}</h3>
      </div>

      <motion.div
        className="order-1 lg:order-none flex-1 w-full group relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reverse ? slideInFromRight : slideInFromLeft}
      >
        <div className="relative w-full h-48 sm:h-56 md:h-64 lg:h-80 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-orange-500/20 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
          {project.imageSrc ? (
            <Image
              src={withBasePath(project.imageSrc)}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500"></div>
            </div>
          )}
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
        <h3 className="hidden text-3xl font-bold text-white md:block">{project.title}</h3>
        <p className="text-gray-400 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-4 flex-wrap">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 transition-shadow hover:shadow-[0_12px_40px_rgba(59,130,246,0.18)] transform hover:scale-105 flex items-center gap-2"
          >
            <Github size={18} />
            View Github
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white rounded-lg transition-all duration-300 transition-shadow hover:shadow-[0_12px_40px_rgba(251,146,60,0.18)] transform hover:scale-105 flex items-center gap-2"
          >
            <ExternalLink size={18} />
            View Project
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Projects
        </h2>

        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
