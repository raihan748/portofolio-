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
    <div className="relative w-full py-4 bg-[#9810FA] text-black border-y-3 border-white overflow-hidden shadow-[0_6px_0_0_#1E1A4D]">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-3 mx-6 text-sm sm:text-base font-display font-black tracking-wider text-black uppercase"
            >
              <Icon className="w-5 h-5 text-black stroke-[2.5]" />
              <span className="hover:text-white transition-colors">{item.text}</span>
              <span className="text-black font-mono font-black ml-4">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
