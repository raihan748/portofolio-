import React, { useState } from 'react';
import { Sparkles, Layers, Server, Shield, Cpu, Terminal, Check } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const categoryIconMap: Record<string, React.ElementType> = {
  Sparkles,
  Layers,
  Server,
  Shield,
  Cpu,
  Terminal
};

export const TechStack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Eyebrow & Title */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // 02. TECH STACK & ARSENAL
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            ENGINEERED WITH <span className="text-[#9810FA] underline decoration-4 underline-offset-8">MODERN TOOLS</span>.
          </h2>
          <p className="text-zinc-300 font-mono text-sm sm:text-base mt-3 max-w-xl">
            Battle-tested frameworks, AI agent orchestrators, backend runtimes, and defense practices.
          </p>
        </div>

        {/* Category Pills Tab Selector */}
        <div className="flex flex-wrap gap-2 p-2 bg-[#0c0b16] border-3 border-[#3B3663] shadow-neo-indigo self-start md:self-auto">
          {skillCategories.map((cat, idx) => {
            const Icon = categoryIconMap[cat.iconName] || Terminal;
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`neo-btn flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-mono font-black uppercase tracking-wider transition-all border-2 ${
                  isActive
                    ? 'bg-[#9810FA] text-black border-white shadow-neo-white'
                    : 'bg-[#121024] text-zinc-300 border-[#27273A] hover:text-white hover:border-zinc-500'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2.5]" />
                <span>{cat.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories[activeTab].skills.map((skill, sIdx) => (
          <div
            key={sIdx}
            className={`neo-card-hover relative p-5 bg-[#0c0b16] border-3 transition-all ${
              skill.highlight
                ? 'border-[#9810FA] shadow-neo-purple'
                : 'border-[#27273A] shadow-neo-indigo hover:border-white'
            }`}
          >
            <div className="flex items-start justify-between mb-3 gap-2">
              <div className="font-display text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#9810FA] border border-white"></span>
                {skill.name}
              </div>
              <span
                className={`px-2.5 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider border-2 ${
                  skill.level === 'Expert'
                    ? 'bg-[#9810FA] text-black border-white'
                    : skill.level === 'Advanced'
                    ? 'bg-emerald-400 text-black border-white'
                    : 'bg-[#1E1A4D] text-white border-[#3B3663]'
                }`}
              >
                {skill.level}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono mt-3 pt-2 border-t border-white/10">
              <Check className="w-4 h-4 text-[#9810FA] stroke-[2.5]" />
              <span>Production-ready & active workflow</span>
            </div>
          </div>
        ))}
      </div>

      {/* All Category Overview Bar */}
      <div className="mt-12 p-6 bg-[#0c0b16] border-3 border-white shadow-neo-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#9810FA] border-2 border-white flex items-center justify-center text-black">
            <Cpu className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="text-base font-black text-white font-display uppercase tracking-wide">CONTINUOUS EVOLUTION PROTOCOL</div>
            <div className="text-xs text-zinc-300 font-mono">Regularly exploring new LLM benchmarks, WebAssembly, and systems programming.</div>
          </div>
        </div>
        <a
          href="#projects"
          className="neo-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1A4D] hover:bg-[#282363] text-white text-xs font-mono font-black uppercase border-2 border-[#E5DBB2] shadow-neo-beige"
        >
          <span>SEE HOW I APPLY THEM IN PROJECTS</span>
          <span className="text-[#9810FA] text-base font-black">→</span>
        </a>
      </div>
    </section>
  );
};
