import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { timelineData } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#1E1A4D]/25 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Eyebrow & Title */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-[#9810FA] tracking-widest uppercase">// 04. EXPERIENCE & JOURNEY</span>
        <div className="h-px w-16 bg-[#9810FA]/40"></div>
      </div>

      <div className="mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
          CHRONICLES OF <span className="text-[#9810FA]">GROWTH</span> & CRAFT.
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
          Key milestones across software engineering, AI acceleration, and system building.
        </p>
      </div>

      {/* Vertical Timeline Tree */}
      <div className="relative pl-6 sm:pl-10 md:pl-12 border-l-2 border-[#27273A] space-y-12 ml-2 sm:ml-4">
        {timelineData.map((item) => {
          const isWork = item.type === 'Work';
          return (
            <div key={item.id} className="relative group">
              {/* Glowing Node on Timeline Axis */}
              <div className="absolute -left-[31px] sm:-left-[47px] md:-left-[55px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0c0b16] border-2 border-[#9810FA] flex items-center justify-center shadow-violet-glow group-hover:scale-125 transition-transform duration-300">
                {isWork ? (
                  <Briefcase className="w-3.5 h-3.5 text-[#9810FA]" />
                ) : (
                  <GraduationCap className="w-3.5 h-3.5 text-[#E5DBB2]" />
                )}
              </div>

              {/* Timeline Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0b16] border border-[#27273A] group-hover:border-[#9810FA]/60 group-hover:bg-[#121024] transition-all duration-300 glow-card">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#1E1A4D] text-[#E5DBB2] border border-[#3B3663]">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400">
                      <MapPin className="w-3 h-3 text-[#9810FA]" />
                      {item.location}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    {item.type}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-1">
                  {item.role}
                </h3>
                <div className="text-sm font-semibold text-[#9810FA] font-mono mb-4">
                  @ {item.organization}
                </div>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  {item.highlights.map((high, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{high}</span>
                    </div>
                  ))}
                </div>

                {/* Skills used */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[#1E1A4D]/50 text-zinc-300 border border-[#3B3663]"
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
