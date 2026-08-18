import React from 'react';
import { Terminal, ArrowUp, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050508] border-t-3 border-white py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#9810FA] text-black flex items-center justify-center border-2 border-white shadow-neo-white">
              <Terminal className="w-4 h-4 text-black stroke-[2.5]" />
            </div>
            <span className="font-display text-base sm:text-lg font-black text-white">
              {personalInfo.name}<span className="text-[#9810FA]">.DEV</span>
            </span>
          </div>
          <p className="text-xs text-zinc-400 font-mono text-center md:text-left">
            Architecting intelligent systems & high-performance web experiences.
          </p>
        </div>

        {/* Center Credits */}
        <div className="text-center font-mono text-xs text-zinc-300 flex items-center gap-1.5 bg-[#0c0b16] px-4 py-2 border-2 border-[#3B3663]">
          <span>Crafted with</span>
          <span className="text-[#9810FA] font-black">⚡</span>
          <span>by</span>
          <span className="text-[#E5DBB2] font-black">{personalInfo.fullName.toUpperCase()}</span>
          <span>© {currentYear}</span>
        </div>

        {/* Back to top & Socials */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn p-2 bg-[#121024] hover:bg-[#1E1A4D] border-2 border-white text-white shadow-neo-white"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn p-2 bg-[#121024] hover:bg-[#1E1A4D] border-2 border-[#38BDF8] text-[#38BDF8] shadow-neo-cyan"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="neo-btn p-2 bg-[#121024] hover:bg-[#1E1A4D] border-2 border-[#9810FA] text-[#9810FA] shadow-neo-purple"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="neo-btn flex items-center gap-1 px-4 py-2 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-xs font-mono font-black border-2 border-white shadow-neo-white uppercase"
            aria-label="Back to top"
          >
            <span>TOP</span>
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
