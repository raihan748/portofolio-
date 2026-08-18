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
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#9810FA]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121024]/90 border border-[#9810FA]/40 shadow-[0_0_20px_rgba(152,16,250,0.2)] mb-8 animate-float">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs sm:text-sm font-mono font-medium text-[#E5DBB2]">
            {personalInfo.status}
          </span>
          <span className="text-zinc-500">•</span>
          <span className="text-xs font-mono text-zinc-400">{personalInfo.location}</span>
        </div>

        {/* Massive Headline (96px spec) */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black tracking-tighter leading-[1.05] text-white uppercase max-w-5xl mb-6">
          <span className="text-zinc-400 font-medium block text-xl sm:text-2xl md:text-3xl tracking-widest font-mono mb-2 text-[#E5DBB2]">
            HELLO, WORLD. I'M {personalInfo.name.toUpperCase()}
          </span>
          SOFTWARE ENGINEER <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E5DBB2] to-[#9810FA]">
            & AI ENTHUSIAST
          </span>
        </h1>

        {/* Punchy Narrative Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl font-normal leading-relaxed mb-10">
          {personalInfo.shortBio}
        </p>

        {/* Dual Call To Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#9810FA] text-white text-sm sm:text-base font-bold tracking-wide transition-all duration-300 glow-primary glow-primary-hover hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
            <span>EXPLORE WORK</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>

          <button
            onClick={onOpenCv}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#1E1A4D] hover:bg-[#282363] text-white text-sm sm:text-base font-semibold border border-[#3B3663] transition-all hover:border-[#9810FA]/60 hover:shadow-[0_4px_20px_rgba(30,26,77,0.8)] active:scale-95"
          >
            <Download className="w-4 h-4 text-[#E5DBB2]" />
            <span>DOWNLOAD CV</span>
          </button>
        </div>

        {/* Interactive Code Preview Terminal Card */}
        <div className="w-full max-w-3xl rounded-xl border border-[#27273A] bg-[#0c0b16]/90 p-4 sm:p-5 shadow-2xl backdrop-blur-xl text-left relative overflow-hidden glow-card">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="ml-2 font-mono text-xs text-zinc-400 flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-[#9810FA]" />
                raihan@dev-node:~
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#9810FA]/20 text-[#9810FA] border border-[#9810FA]/30">
                <Cpu className="w-3 h-3" /> Node v24.14
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-3 h-3" /> Ready
              </span>
            </div>
          </div>

          <div className="font-mono text-xs sm:text-sm text-zinc-300 space-y-1.5 overflow-x-auto">
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-[#9810FA] font-bold">❯</span>
              <span>cat profile.config.json</span>
            </div>
            <p className="text-zinc-400">
              <span className="text-[#9810FA]">"stack"</span>: [<span className="text-[#E5DBB2]">"TypeScript"</span>, <span className="text-[#E5DBB2]">"React"</span>, <span className="text-[#E5DBB2]">"Node.js"</span>, <span className="text-[#E5DBB2]">"AI Agents"</span>, <span className="text-[#E5DBB2]">"TailwindCSS"</span>],
            </p>
            <p className="text-zinc-400">
              <span className="text-[#9810FA]">"focus"</span>: <span className="text-emerald-400">"High-velocity shipping, autonomous LLM tooling & scalable web architectures"</span>,
            </p>
            <p className="text-zinc-400">
              <span className="text-[#9810FA]">"openForWork"</span>: <span className="text-cyan-400">true</span>
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="mt-12 inline-flex flex-col items-center gap-1.5 text-zinc-500 hover:text-[#9810FA] transition-colors"
          aria-label="Scroll down"
        >
          <span className="font-mono text-[11px] tracking-widest uppercase">Scroll to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#9810FA]" />
        </a>

      </div>
    </section>
  );
};
