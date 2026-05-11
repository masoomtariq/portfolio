"use client";

import Image from 'next/image';
import { Github, Linkedin, Mail, MapPin, GraduationCap, Briefcase, Award } from 'lucide-react';
import { TypingAnimation } from './ui/typing-animation';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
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
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
          <div className="flex-1 space-y-4 text-left">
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
          </div>

          <div className="relative">
            <div className="w-64 h-64 rounded-full overflow-hidden ring-4 ring-blue-500/50 ring-offset-4 ring-offset-black transition-shadow duration-300 hover:shadow-[0_25px_80px_rgba(59,130,246,0.16)]">
              <Image
                src="/Profile%20image.png"
                alt="M. Masoom Tariq"
                width={256}
                height={256}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="flex-1 space-y-4 text-left">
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
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mt-16">
          <div className="flex gap-4">
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Contact
            </button>
            <a
              href="/M_Masoom_Tariq_Resume.pdf"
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
        </div>
      </div>
    </section>
  );
}
