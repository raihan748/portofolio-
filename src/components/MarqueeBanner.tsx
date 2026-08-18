import React from 'react';
import { Sparkles, Terminal, Shield, Zap, Cpu, Code2, Globe } from 'lucide-react';

export const MarqueeBanner: React.FC = () => {
  const items = [
    { text: 'FULL-STACK ENGINEERING', icon: Code2 },
    { text: 'AGENTIC AI WORKFLOWS', icon: Sparkles },
    { text: 'REACTIVE WEB ARCHITECTURE', icon: Zap },
    { text: 'HIGH PERFORMANCE SYSTEMS', icon: Cpu },
    { text: 'CYBERSECURITY & DEFENSE', icon: Shield },
    { text: 'API & CLOUD INFRASTRUCTURE', icon: Globe },
    { text: 'TERMINAL & CLI SPECIALIST', icon: Terminal },
  ];

  return (
    <div className="relative w-full py-4 bg-[#121024] border-y border-[#27273A] overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-3 mx-6 text-xs sm:text-sm font-mono font-bold tracking-wider text-zinc-300 uppercase"
            >
              <Icon className="w-4 h-4 text-[#9810FA]" />
              <span className="hover:text-white transition-colors">{item.text}</span>
              <span className="text-zinc-600 ml-4 font-normal">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
