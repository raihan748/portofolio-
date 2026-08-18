import React from 'react';
import { Sparkles, ArrowRight, Download, Terminal, Cpu, ShieldCheck, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCv }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern bg-radial-hero">
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#9810FA]/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 left-10 w-[350px] h-[350px] bg-[#1E1A4D]/40 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center">
        
        {/* Neobrutalist Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#121024] border-2 border-[#9810FA] shadow-neo-purple mb-8 animate-float">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-white"></span>
          </span>
          <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#E5DBB2]">
            {personalInfo.status}
          </span>
          <span className="text-zinc-500 font-bold">/</span>
          <span className="text-xs font-mono font-bold text-white uppercase">{personalInfo.location}</span>
        </div>

        {/* Massive Neobrutalist Headline (Syne font) */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black tracking-tight leading-[1.02] text-white uppercase max-w-5xl mb-6">
          <span className="text-[#E5DBB2] font-mono block text-lg sm:text-xl md:text-2xl tracking-widest font-bold mb-3">
            [ HELLO, WORLD. I'M {personalInfo.name.toUpperCase()} ]
          </span>
          SOFTWARE ENGINEER <br />
          <span className="text-black bg-[#9810FA] px-3 sm:px-5 py-0.5 sm:py-1 inline-block border-2 sm:border-3 border-white shadow-neo-white my-1 sm:my-2 rotate-[-0.5deg]">
            & AI ENTHUSIAST
          </span>
        </h1>

        {/* Punchy Narrative Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl font-mono leading-relaxed mb-10">
          {personalInfo.shortBio}
        </p>

        {/* Dual Call To Actions */}
        <div className="flex flex-wrap items-center justify-center gap-5 mb-14">
          <a
            href="#projects"
            className="neo-btn group inline-flex items-center gap-3 px-8 py-4 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-sm sm:text-base font-display font-black tracking-wider border-3 border-white shadow-neo-white"
          >
            <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
            <span>EXPLORE WORK</span>
            <ArrowRight className="w-5 h-5 stroke-[2.5] transition-transform group-hover:translate-x-1" />
          </a>

          <button
            onClick={onOpenCv}
            className="neo-btn inline-flex items-center gap-2.5 px-8 py-4 bg-[#1E1A4D] hover:bg-[#282363] text-white text-sm sm:text-base font-mono font-black tracking-wider border-3 border-[#E5DBB2] shadow-neo-beige"
          >
            <Download className="w-4 h-4 text-[#E5DBB2] stroke-[2.5]" />
            <span>DOWNLOAD CV</span>
          </button>
        </div>

        {/* Neobrutalist Terminal Window Card */}
        <div className="w-full max-w-3xl rounded-none border-3 border-[#9810FA] bg-[#0c0b16] p-4 sm:p-6 shadow-neo-card text-left relative overflow-hidden">
          <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#27273A]">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 bg-red-500 border border-black"></div>
              <div className="w-3.5 h-3.5 bg-yellow-500 border border-black"></div>
              <div className="w-3.5 h-3.5 bg-green-500 border border-black"></div>
              <span className="ml-2 font-mono text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-[#9810FA]" />
                raihan@dev-node:~
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-[11px] font-bold bg-[#9810FA] text-black border border-white">
                <Cpu className="w-3.5 h-3.5" /> Node v24.14
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-[11px] font-bold bg-emerald-400 text-black border border-white">
                <ShieldCheck className="w-3.5 h-3.5" /> Ready
              </span>
            </div>
          </div>

          <div className="font-mono text-xs sm:text-sm text-zinc-200 space-y-2 overflow-x-auto">
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="text-[#9810FA] font-black text-base">❯</span>
              <span className="font-bold text-white">cat profile.config.json</span>
            </div>
            <p className="text-zinc-300">
              <span className="text-[#9810FA] font-bold">"stack"</span>: [<span className="text-[#E5DBB2]">"TypeScript"</span>, <span className="text-[#E5DBB2]">"React"</span>, <span className="text-[#E5DBB2]">"Node.js"</span>, <span className="text-[#E5DBB2]">"Agentic AI"</span>, <span className="text-[#E5DBB2]">"TailwindCSS"</span>],
            </p>
            <p className="text-zinc-300">
              <span className="text-[#9810FA] font-bold">"focus"</span>: <span className="text-emerald-400 font-semibold">"High-velocity shipping, autonomous LLM tooling & scalable web architectures"</span>,
            </p>
            <p className="text-zinc-300">
              <span className="text-[#9810FA] font-bold">"openForWork"</span>: <span className="text-cyan-300 font-black">true</span>
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="mt-12 inline-flex flex-col items-center gap-1.5 text-zinc-400 hover:text-[#9810FA] transition-colors neo-btn"
          aria-label="Scroll down"
        >
          <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#E5DBB2]">[ SCROLL TO EXPLORE ]</span>
          <ChevronDown className="w-5 h-5 animate-bounce text-[#9810FA] stroke-[2.5]" />
        </a>

      </div>
    </section>
  );
};
