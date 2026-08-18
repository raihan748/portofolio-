import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { timelineData } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#1E1A4D]/25 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Eyebrow & Title */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // 04. EXPERIENCE & JOURNEY
        </span>
      </div>

      <div className="mb-14">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
          CHRONICLES OF <span className="text-[#9810FA] underline decoration-4 underline-offset-8">GROWTH</span> & CRAFT.
        </h2>
        <p className="text-zinc-300 font-mono text-sm sm:text-base mt-3 max-w-xl">
          Key milestones across software engineering, AI acceleration, and system building.
        </p>
      </div>

      {/* Vertical Neobrutalist Timeline Tree */}
      <div className="relative pl-6 sm:pl-10 md:pl-12 border-l-4 border-[#9810FA] space-y-12 ml-2 sm:ml-4">
        {timelineData.map((item) => {
          const isWork = item.type === 'Work';
          return (
            <div key={item.id} className="relative group">
              {/* Neobrutalist Node on Timeline Axis */}
              <div className="absolute -left-[35px] sm:-left-[51px] md:-left-[59px] top-1.5 w-8 h-8 sm:w-9 sm:h-9 bg-[#9810FA] border-2 border-white flex items-center justify-center shadow-neo-white">
                {isWork ? (
                  <Briefcase className="w-4 h-4 text-black stroke-[2.5]" />
                ) : (
                  <GraduationCap className="w-4 h-4 text-black stroke-[2.5]" />
                )}
              </div>

              {/* Timeline Card */}
              <div className="neo-card-hover p-6 sm:p-8 bg-[#0c0b16] border-3 border-white shadow-neo-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-black bg-[#1E1A4D] text-[#E5DBB2] border-2 border-[#E5DBB2]">
                      <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-zinc-300">
                      <MapPin className="w-3.5 h-3.5 text-[#9810FA]" />
                      {item.location}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-black uppercase tracking-widest text-[#9810FA] bg-black px-2 py-0.5 border border-[#9810FA]">
                    [{item.type}]
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-1">
                  {item.role}
                </h3>
                <div className="text-sm font-black text-[#9810FA] font-mono mb-4">
                  @ {item.organization}
                </div>

                <p className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  {item.highlights.map((high, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span className="font-mono">{high}</span>
                    </div>
                  ))}
                </div>

                {/* Skills used */}
                <div className="flex flex-wrap gap-2 pt-4 border-t-2 border-white/10">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-xs font-mono font-bold bg-[#1E1A4D] text-white border border-[#3B3663]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
