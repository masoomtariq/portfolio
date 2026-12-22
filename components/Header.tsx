"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { withBasePath } from '@/lib/site-path';

export function Header() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/10">
              <Image src={withBasePath('/circle_profile_icon.png')} alt="Profile" width={36} height={36} className="object-cover" />
            </div>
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

          <button
            onClick={() => setOpen((s) => !s)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden text-white p-2 rounded-md"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="absolute left-4 right-4 mt-2 bg-black/60 backdrop-blur-sm rounded-lg border border-white/10 p-4 z-50">
            <nav className="flex flex-col gap-3">
              <button onClick={() => scrollToSection('about')} className="text-gray-200 text-left py-2">About</button>
              <button onClick={() => scrollToSection('skills')} className="text-gray-200 text-left py-2">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-200 text-left py-2">Projects</button>
              <button onClick={() => scrollToSection('experience')} className="text-gray-200 text-left py-2">Experience</button>
              <button onClick={() => scrollToSection('education')} className="text-gray-200 text-left py-2">Education</button>
              <button onClick={() => scrollToSection('certifications')} className="text-gray-200 text-left py-2">Certifications</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-200 text-left py-2">Contact</button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
