import { Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-transparent">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-gray-400 text-sm">
            © 2026 Masoom Tariq. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
