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
    <footer className="w-full bg-[#050508] border-t border-[#27273A] py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#9810FA] to-[#1E1A4D] flex items-center justify-center border border-[#9810FA]/40 shadow-violet-glow">
              <Terminal className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-mono text-base font-extrabold text-white">
              {personalInfo.name}<span className="text-[#9810FA]">.DEV</span>
            </span>
          </div>
          <p className="text-xs text-zinc-500 font-mono text-center md:text-left">
            Architecting intelligent systems & high-performance web experiences.
          </p>
        </div>

        {/* Center Credits */}
        <div className="text-center font-mono text-xs text-zinc-400 flex items-center gap-1.5">
          <span>Crafted with</span>
          <span className="text-[#9810FA]">⚡</span>
          <span>by</span>
          <span className="text-[#E5DBB2] font-bold">{personalInfo.fullName}</span>
          <span>© {currentYear}</span>
        </div>

        {/* Back to top & Socials */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#121024] hover:bg-[#1E1A4D] border border-[#27273A] text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#121024] hover:bg-[#1E1A4D] border border-[#27273A] text-zinc-400 hover:text-[#38BDF8] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 rounded-lg bg-[#121024] hover:bg-[#1E1A4D] border border-[#27273A] text-zinc-400 hover:text-[#9810FA] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1E1A4D] hover:bg-[#9810FA] text-white text-xs font-mono font-semibold border border-[#3B3663] transition-all hover:shadow-violet-glow"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
