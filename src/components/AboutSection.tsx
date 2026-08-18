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
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-[#9810FA] tracking-widest uppercase">// 01. ABOUT & PHILOSOPHY</span>
        <div className="h-px w-16 bg-[#9810FA]/40"></div>
      </div>

      {/* Section Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase mb-8 max-w-4xl leading-tight">
        BRIDGING CUTTING-EDGE <span className="text-[#9810FA]">AI CAPABILITIES</span> WITH BULLETPROOF WEB ENGINEERING.
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Bio & Narrative Column */}
        <div className="lg:col-span-7 space-y-6 text-zinc-300 text-base sm:text-lg leading-relaxed">
          <p>
            I am a <strong className="text-white font-semibold">Software Engineer</strong> based in {personalInfo.location}, dedicated to developing robust full-stack applications, intelligent AI workflows, and resilient software foundations.
          </p>
          <p>
            Rather than treating AI as a buzzword, I actively build <strong className="text-[#E5DBB2]">autonomous agent systems</strong>, RAG pipelines, and high-performance interactive interfaces. My development philosophy revolves around <span className="text-white underline decoration-[#9810FA] decoration-2 underline-offset-4">extreme code clarity</span>, rapid iteration, and user experiences that leave lasting impressions.
          </p>
          <p className="text-sm font-mono text-zinc-400 bg-[#121024]/80 p-4 rounded-xl border border-[#27273A] border-l-4 border-l-[#9810FA]">
            "Building software isn't just about syntax—it's about orchestrating architecture, security, and human experience into a unified, seamless craft."
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-[#E5DBB2] hover:text-white transition-colors group"
            >
              <span>DISCUSS A COLLABORATION</span>
              <ArrowUpRight className="w-4 h-4 text-[#9810FA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="text-zinc-600">•</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-zinc-400 hover:text-white transition-colors"
            >
              <span>GITHUB PROFILE</span>
              <ArrowUpRight className="w-4 h-4 text-[#9810FA]" />
            </a>
          </div>
        </div>

        {/* Stats & Metrics Column */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {statMetrics.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || Sparkles;
            return (
              <div
                key={index}
                className="group relative p-5 rounded-2xl bg-[#0c0b16] border border-[#27273A] transition-all duration-300 hover:border-[#9810FA]/50 hover:bg-[#121024] glow-card"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1E1A4D]/80 border border-[#3B3663] flex items-center justify-center mb-4 text-[#9810FA] group-hover:scale-110 group-hover:bg-[#9810FA] group-hover:text-white transition-all duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight group-hover:text-[#E5DBB2] transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-zinc-200 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-400 mt-0.5 font-normal">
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
