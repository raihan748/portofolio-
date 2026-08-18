import React from 'react';
import { Rocket, CheckCircle, Terminal, Cpu, Sparkles, ArrowUpRight, Code, Shield } from 'lucide-react';
import { statMetrics, personalInfo } from '../data/portfolioData';

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  CheckCircle,
  Terminal,
  Cpu,
  Code,
  Shield
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#1E1A4D]/30 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Section Eyebrow */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // 01. ABOUT & PHILOSOPHY
        </span>
      </div>

      {/* Section Heading */}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase mb-10 max-w-5xl leading-tight">
        BRIDGING CUTTING-EDGE <span className="text-[#9810FA] underline decoration-4 underline-offset-8">AI CAPABILITIES</span> WITH BULLETPROOF ENGINEERING.
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Bio & Narrative Column */}
        <div className="lg:col-span-7 space-y-6 text-zinc-300 text-base sm:text-lg leading-relaxed font-sans">
          <p>
            I am a <strong className="text-white font-black bg-[#1E1A4D] px-2 py-0.5 border border-[#3B3663]">Software Engineer</strong> based in {personalInfo.location}, dedicated to developing robust full-stack applications, intelligent AI workflows, and resilient software foundations.
          </p>
          <p>
            Rather than treating AI as a buzzword, I actively build <strong className="text-[#E5DBB2] font-mono">autonomous agent systems</strong>, RAG pipelines, and high-performance interactive interfaces. My development philosophy revolves around <span className="text-white font-bold bg-[#9810FA]/20 px-1.5 py-0.5 border-b-2 border-[#9810FA]">extreme code clarity</span>, rapid iteration, and user experiences that leave lasting impressions.
          </p>
          
          <div className="font-mono text-sm sm:text-base text-white bg-[#0c0b16] p-5 border-3 border-[#9810FA] shadow-neo-card">
            <span className="text-[#9810FA] font-black text-lg block mb-1">/* CORE MOTTO */</span>
            "Building software isn't just about syntax—it's about orchestrating architecture, security, and human experience into a unified, seamless craft."
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="neo-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#E5DBB2] text-black font-display font-black text-xs sm:text-sm border-2 border-white shadow-neo-white"
            >
              <span>DISCUSS A COLLABORATION</span>
              <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1A4D] text-white font-mono font-bold text-xs sm:text-sm border-2 border-[#3B3663] shadow-neo-indigo"
            >
              <span>GITHUB PROFILE</span>
              <ArrowUpRight className="w-4 h-4 text-[#9810FA] stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Stats & Metrics Column */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-5">
          {statMetrics.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || Sparkles;
            const shadows = ['shadow-neo-purple', 'shadow-neo-beige', 'shadow-neo-cyan', 'shadow-neo-emerald'];
            const currentShadow = shadows[index % shadows.length];

            return (
              <div
                key={index}
                className={`neo-card-hover relative p-5 bg-[#0c0b16] border-3 border-white ${currentShadow}`}
              >
                <div className="w-10 h-10 bg-[#1E1A4D] border-2 border-white flex items-center justify-center mb-4 text-[#9810FA]">
                  <IconComponent className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-black text-[#E5DBB2] font-mono mt-1 uppercase">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-400 mt-1 font-mono">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
