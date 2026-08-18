import React, { useState } from 'react';
import { ExternalLink, Sparkles, Layers, ChevronLeft, ChevronRight, Maximize2, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../data/types';
import { GithubIcon } from './Icons';

export const StackedProjects: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');

  const total = projectsData.length;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Glow orb */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#9810FA]/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-[#9810FA] tracking-widest uppercase">// 03. FEATURED WORK & EXPERIMENTS</span>
        <div className="h-px w-16 bg-[#9810FA]/40"></div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
            STACKED SHOWCASE <span className="text-[#9810FA]">DECK</span>.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
            A deck of high-impact engineering projects. Swipe, flip through the cards, or switch to grid view.
          </p>
        </div>

        {/* View Switcher & Deck Controls */}
        <div className="flex items-center gap-3">
          <div className="p-1 rounded-xl bg-[#0c0b16] border border-[#27273A] flex items-center gap-1">
            <button
              onClick={() => setViewMode('deck')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                viewMode === 'deck'
                  ? 'bg-[#9810FA] text-white shadow-violet-glow font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Deck View</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#9810FA] text-white shadow-violet-glow font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </div>

          {viewMode === 'deck' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-xl bg-[#1E1A4D] hover:bg-[#2e2868] text-white flex items-center justify-center border border-[#3B3663] transition-all hover:border-[#9810FA]"
                aria-label="Previous card"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-xl bg-[#9810FA] hover:bg-[#a825ff] text-white flex items-center justify-center shadow-violet-glow transition-all hover:scale-105"
                aria-label="Next card"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Card Index Pills in Deck View */}
      {viewMode === 'deck' && (
        <div className="flex items-center justify-center gap-2 mb-8">
          {projectsData.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-10 bg-[#9810FA] shadow-[0_0_12px_#9810FA]'
                  : 'w-2 bg-zinc-700 hover:bg-zinc-500'
              }`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* DECK MODE CONTAINER */}
      {viewMode === 'deck' ? (
        <div className="relative min-h-[560px] md:min-h-[500px] flex items-center justify-center">
          {projectsData.map((project, index) => {
            const offset = (index - currentIndex + total) % total;
            const isTop = offset === 0;
            const isSecond = offset === 1;

            if (offset > 2) return null;

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (!isTop) setCurrentIndex(index);
                }}
                style={{
                  transform: `translateY(${offset * 18}px) scale(${1 - offset * 0.05})`,
                  zIndex: 30 - offset,
                  opacity: isTop ? 1 : isSecond ? 0.65 : 0.35,
                }}
                className={`deck-card absolute top-0 w-full max-w-5xl rounded-3xl border bg-[#0c0b16] transition-all duration-500 overflow-hidden ${
                  isTop
                    ? 'border-[#9810FA] shadow-[0_15px_50px_rgba(152,16,250,0.25)] ring-1 ring-[#9810FA]/50 cursor-default'
                    : 'border-[#27273A] cursor-pointer hover:border-[#3B3663]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
                  
                  {/* Left Content Area */}
                  <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      {/* Top Meta Bar */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#9810FA]/15 text-[#9810FA] border border-[#9810FA]/30">
                          <Sparkles className="w-3.5 h-3.5" />
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">
                          CARD 0{index + 1} / 0{total}
                        </span>
                      </div>

                      {/* Project Title & Tagline */}
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase mb-2">
                        {project.title}
                      </h3>
                      <p className="text-[#E5DBB2] font-mono text-xs sm:text-sm font-medium mb-4">
                        {project.tagline}
                      </p>

                      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#1E1A4D]/80 text-zinc-200 border border-[#3B3663]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9810FA] hover:bg-[#a825ff] text-white text-xs sm:text-sm font-bold glow-primary transition-all hover:scale-105"
                      >
                        <span>Deep Dive Architecture</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#121024] hover:bg-[#1E1A4D] text-zinc-200 hover:text-white border border-[#27273A] text-xs sm:text-sm font-semibold transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Code Repository</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Image / Visual Preview */}
                  <div className="lg:col-span-5 relative bg-[#121024] overflow-hidden min-h-[220px] lg:min-h-full flex items-center justify-center p-6 border-t lg:border-t-0 lg:border-l border-[#27273A]">
                    <div className="absolute inset-0 bg-radial-purple opacity-40"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[10px] font-mono text-zinc-300">
                      FEATURED ARCHITECTURE
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* GRID MODE CONTAINER */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl border border-[#27273A] bg-[#0c0b16] hover:border-[#9810FA] transition-all duration-300 overflow-hidden flex flex-col justify-between glow-card"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-black/80 backdrop-blur-md text-[#9810FA] border border-[#9810FA]/40">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white uppercase mb-1">{project.title}</h3>
                  <p className="text-[#E5DBB2] font-mono text-xs mb-3">{project.tagline}</p>
                  <p className="text-zinc-300 text-sm leading-relaxed mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#1E1A4D] text-zinc-300 border border-[#3B3663]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 py-2.5 rounded-full bg-[#9810FA] hover:bg-[#a825ff] text-white text-xs font-bold text-center glow-primary"
                  >
                    View Details
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full bg-[#121024] hover:bg-[#1E1A4D] text-white border border-[#27273A]"
                      aria-label="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PROJECT DEEP DIVE MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c0b16] border border-[#9810FA] p-6 sm:p-8 shadow-[0_0_50px_rgba(152,16,250,0.3)]">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#1E1A4D] text-zinc-300 hover:text-white border border-[#3B3663] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#9810FA]/20 text-[#9810FA] border border-[#9810FA]/40 mb-2">
                {selectedProject.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">{selectedProject.title}</h2>
              <p className="text-[#E5DBB2] font-mono text-sm mt-1">{selectedProject.tagline}</p>
            </div>

            {/* Long Description */}
            <div className="space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <div>
                <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  // PROJECT OVERVIEW & SCOPE
                </h4>
                <p>{selectedProject.longDescription}</p>
              </div>

              {/* Key Architecture Highlights */}
              <div className="p-5 rounded-2xl bg-[#121024] border border-[#27273A]">
                <h4 className="text-xs font-mono font-bold text-[#9810FA] uppercase tracking-wider mb-3">
                  // CORE ARCHITECTURAL HIGHLIGHTS
                </h4>
                <ul className="space-y-2">
                  {selectedProject.architecture.map((arch, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{arch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Metrics */}
              <div>
                <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  // MEASURED IMPACT & PERFORMANCE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedProject.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="p-3 rounded-xl bg-[#1E1A4D]/50 border border-[#3B3663] text-xs font-mono text-white">
                      ⚡ {metric}
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9810FA] text-white text-xs sm:text-sm font-bold glow-primary"
                  >
                    <span>View Live Demonstration</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E1A4D] hover:bg-[#282363] text-white text-xs sm:text-sm font-semibold border border-[#3B3663]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
