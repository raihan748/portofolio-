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
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-[#9810FA] tracking-widest uppercase">// 02. TECH STACK & ARSENAL</span>
        <div className="h-px w-16 bg-[#9810FA]/40"></div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
            ENGINEERED WITH <span className="text-[#9810FA]">MODERN TOOLS</span> & INTELLECT.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
            A curated matrix of battle-tested frameworks, AI libraries, backend runtimes, and security practices.
          </p>
        </div>

        {/* Category Pills Tab Selector */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0c0b16] border border-[#27273A] self-start md:self-auto">
          {skillCategories.map((cat, idx) => {
            const Icon = categoryIconMap[cat.iconName] || Terminal;
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#9810FA] text-white shadow-[0_0_20px_rgba(152,16,250,0.5)] font-bold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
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
            className={`group relative p-5 rounded-2xl bg-[#0c0b16] border transition-all duration-300 ${
              skill.highlight
                ? 'border-[#9810FA]/40 bg-gradient-to-br from-[#121024] to-[#0c0b16] shadow-[0_4px_25px_rgba(152,16,250,0.15)] hover:border-[#9810FA]'
                : 'border-[#27273A] hover:border-[#3B3663] hover:bg-[#121024]'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="font-mono text-base font-bold text-white group-hover:text-[#E5DBB2] transition-colors flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9810FA] group-hover:scale-125 transition-transform"></span>
                {skill.name}
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider ${
                  skill.level === 'Expert'
                    ? 'bg-[#9810FA]/20 text-[#9810FA] border border-[#9810FA]/40'
                    : skill.level === 'Advanced'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                }`}
              >
                {skill.level}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-2">
              <Check className="w-3.5 h-3.5 text-[#9810FA]" />
              <span>Production-ready & active workflow</span>
            </div>

            {/* Glowing bottom line indicator on hover */}
            <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#9810FA] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>

      {/* All Category Overview Bar */}
      <div className="mt-12 p-6 rounded-2xl bg-[#0c0b16] border border-[#27273A] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1E1A4D] border border-[#3B3663] flex items-center justify-center text-[#9810FA]">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white font-mono">CONTINUOUS EVOLUTION</div>
            <div className="text-xs text-zinc-400">Regularly exploring new LLM benchmarks, WebAssembly, and systems programming.</div>
          </div>
        </div>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E1A4D] hover:bg-[#282363] text-white text-xs font-mono font-semibold border border-[#3B3663] transition-colors"
        >
          <span>SEE HOW I APPLY THEM IN PROJECTS</span>
          <span className="text-[#9810FA]">→</span>
        </a>
      </div>
    </section>
  );
};
