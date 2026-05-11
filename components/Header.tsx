"use client";

import { Menu } from 'lucide-react';

export function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-md"></div>
            <span className="font-medium text-white">Portfolio</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">About</span>
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">Skills</span>
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">Projects</span>
            </button>
            <button onClick={() => scrollToSection('experience')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">Experience</span>
            </button>
            <button onClick={() => scrollToSection('education')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">Education</span>
            </button>
            <button onClick={() => scrollToSection('certifications')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">Certifications</span>
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition-colors group">
              <span className="pb-1 border-b-2 border-transparent group-hover:border-white transition-all">Contact</span>
            </button>
          </nav>

          <button className="md:hidden text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
