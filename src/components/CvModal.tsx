import React from 'react';
import { X, Printer, FileText, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { personalInfo, projectsData, timelineData, skillCategories } from '../data/portfolioData';
import { GithubIcon } from './Icons';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg animate-in fade-in duration-150 overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#0c0b16] border-3 border-white shadow-neo-card-purple overflow-hidden">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#121024] border-b-3 border-white">
          <div className="flex items-center gap-2 font-display text-xs sm:text-sm font-black text-white uppercase tracking-wider">
            <FileText className="w-4 h-4 text-[#9810FA]" />
            <span>CURRICULUM VITAE — {personalInfo.fullName.toUpperCase()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="neo-btn flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1E1A4D] hover:bg-[#2e2868] text-white text-xs font-mono font-bold border-2 border-white shadow-neo-white"
            >
              <Printer className="w-3.5 h-3.5 stroke-[2.5]" />
              <span className="hidden sm:inline">PRINT / SAVE PDF</span>
            </button>
            <button
              onClick={onClose}
              className="neo-btn p-1.5 bg-[#9810FA] text-black hover:bg-[#B04BFF] border-2 border-white shadow-neo-white"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* CV Printable Body */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#07060d] text-zinc-300 print:bg-white print:text-black">
          
          {/* Header */}
          <div className="border-b-2 border-white/20 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
                {personalInfo.fullName}
              </h1>
              <p className="text-[#9810FA] font-mono text-sm sm:text-base font-bold mt-1 uppercase">
                // {personalInfo.role}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold text-zinc-300 mt-3">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#9810FA]" />
                  {personalInfo.location}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#9810FA]" />
                  {personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <GithubIcon className="w-3.5 h-3.5 text-[#9810FA]" />
                  github.com/raihan748
                </span>
              </div>
            </div>

            <div className="hidden sm:block text-right">
              <span className="inline-block px-3 py-1 font-mono text-xs font-black bg-emerald-400 text-black border-2 border-white shadow-neo-white uppercase">
                STATUS: AVAILABLE
              </span>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-mono font-black text-black bg-[#E5DBB2] px-2 py-0.5 border border-white uppercase tracking-wider inline-block mb-2">
              // PROFESSIONAL SUMMARY
            </h3>
            <p className="text-sm font-mono leading-relaxed text-zinc-200">
              {personalInfo.shortBio} Proven aptitude in fast-paced software development, reactive component architecture, API security, and integrating autonomous agentic intelligence into real-world applications.
            </p>
          </div>

          {/* Core Technical Stack */}
          <div>
            <h3 className="text-xs font-mono font-black text-black bg-[#E5DBB2] px-2 py-0.5 border border-white uppercase tracking-wider inline-block mb-3">
              // TECHNICAL SKILLS & STACK
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="p-4 bg-[#0c0b16] border-2 border-white shadow-neo-white">
                  <div className="text-xs font-display font-black text-[#9810FA] uppercase mb-2">{cat.title}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 text-[11px] font-mono font-bold bg-[#1E1A4D] text-white border border-[#3B3663]">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects Highlight */}
          <div>
            <h3 className="text-xs font-mono font-black text-black bg-[#E5DBB2] px-2 py-0.5 border border-white uppercase tracking-wider inline-block mb-3">
              // STANDOUT ENGINEERING PROJECTS
            </h3>
            <div className="space-y-4">
              {projectsData.slice(0, 3).map((proj) => (
                <div key={proj.id} className="p-4 bg-[#0c0b16] border-2 border-white shadow-neo-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-display font-black text-white uppercase">{proj.title}</h4>
                    <span className="text-[11px] font-mono font-bold text-[#9810FA]">[{proj.category}]</span>
                  </div>
                  <p className="text-xs font-mono text-zinc-300 mb-2">{proj.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {proj.tags.map((t, tid) => (
                      <span key={tid} className="text-[10px] font-mono font-bold text-[#E5DBB2]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Education */}
          <div>
            <h3 className="text-xs font-mono font-black text-black bg-[#E5DBB2] px-2 py-0.5 border border-white uppercase tracking-wider inline-block mb-3">
              // EXPERIENCE & EDUCATION
            </h3>
            <div className="space-y-4">
              {timelineData.map((item) => (
                <div key={item.id} className="p-4 bg-[#0c0b16] border-2 border-white shadow-neo-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <div className="text-sm font-display font-black text-white uppercase">{item.role}</div>
                    <span className="text-xs font-mono font-bold text-[#E5DBB2] bg-[#1E1A4D] px-2 py-0.5 border border-[#3B3663]">{item.period}</span>
                  </div>
                  <div className="text-xs text-[#9810FA] font-mono font-bold mb-2">@ {item.organization} — {item.location}</div>
                  <p className="text-xs font-mono text-zinc-300 leading-relaxed mb-2">{item.description}</p>
                  <ul className="space-y-1">
                    {item.highlights.map((h, hid) => (
                      <li key={hid} className="flex items-center gap-2 text-[11px] font-mono text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
