import React, { useState } from 'react';
import { ExternalLink, Sparkles, Layers, ChevronLeft, ChevronRight, Maximize2, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../data/types';
import { GithubIcon } from './Icons';
import { playCardFlipSound, playClickSound } from '../utils/audio';

export const StackedProjects: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');

  const total = projectsData.length;

  const handleNext = () => {
    playCardFlipSound();
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    playCardFlipSound();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Glow orb */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#9810FA]/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // 03. FEATURED WORK & EXPERIMENTS
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            STACKED SHOWCASE <span className="text-black bg-[#9810FA] px-3 py-0.5 border-2 border-white shadow-neo-white">DECK</span>.
          </h2>
          <p className="text-zinc-300 font-mono text-sm sm:text-base mt-3 max-w-xl">
            A deck of high-impact engineering projects. Swipe, flip through the cards, or switch to grid view.
          </p>
        </div>

        {/* View Switcher & Deck Controls */}
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-[#0c0b16] border-2 border-[#3B3663] shadow-neo-indigo flex items-center gap-1">
            <button
              onClick={() => {
                playClickSound();
                setViewMode('deck');
              }}
              className={`neo-btn flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase transition-all ${
                viewMode === 'deck'
                  ? 'bg-[#9810FA] text-black border-2 border-white shadow-neo-white font-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Deck View</span>
            </button>
            <button
              onClick={() => {
                playClickSound();
                setViewMode('grid');
              }}
              className={`neo-btn flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#9810FA] text-black border-2 border-white shadow-neo-white font-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Grid View</span>
            </button>
          </div>

          {viewMode === 'deck' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="neo-btn w-10 h-10 bg-[#1E1A4D] hover:bg-[#2e2868] text-white flex items-center justify-center border-2 border-[#3B3663] shadow-neo-indigo font-bold"
                aria-label="Previous card (or press Left Arrow / K)"
                title="Previous (K / ←)"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button
                onClick={handleNext}
                className="neo-btn w-10 h-10 bg-[#9810FA] hover:bg-[#B04BFF] text-black flex items-center justify-center border-2 border-white shadow-neo-white font-bold"
                aria-label="Next card (or press Right Arrow / J)"
                title="Next (J / →)"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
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
              onClick={() => {
                playCardFlipSound();
                setCurrentIndex(idx);
              }}
              className={`h-3 transition-all duration-200 border border-black ${
                currentIndex === idx
                  ? 'w-10 bg-[#9810FA] border-white shadow-neo-white'
                  : 'w-3 bg-zinc-700 hover:bg-zinc-500'
              }`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* DECK MODE CONTAINER */}
      {viewMode === 'deck' ? (
        <div className="relative min-h-[580px] md:min-h-[520px] flex items-center justify-center">
          {projectsData.map((project, index) => {
            const offset = (index - currentIndex + total) % total;
            const isTop = offset === 0;
            const isSecond = offset === 1;

            if (offset > 2) return null;

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (!isTop) {
                    playCardFlipSound();
                    setCurrentIndex(index);
                  }
                }}
                style={{
                  transform: `translateY(${offset * 20}px) scale(${1 - offset * 0.04})`,
                  zIndex: 30 - offset,
                  opacity: isTop ? 1 : isSecond ? 0.7 : 0.4,
                }}
                className={`deck-card absolute top-0 w-full max-w-5xl bg-[#0c0b16] transition-all duration-400 overflow-hidden ${
                  isTop
                    ? 'border-3 border-white shadow-neo-purple-lg ring-2 ring-[#9810FA] cursor-default'
                    : 'border-3 border-[#27273A] shadow-neo-indigo cursor-pointer hover:border-zinc-400'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
                  
                  {/* Left Content Area */}
                  <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      {/* Top Meta Bar */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white shadow-neo-white uppercase">
                          <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
                          {project.category}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#E5DBB2] bg-[#1E1A4D] px-2 py-0.5 border border-[#3B3663]">
                          CARD 0{index + 1} / 0{total}
                        </span>
                      </div>

                      {/* Project Title & Tagline */}
                      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight uppercase mb-2">
                        {project.title}
                      </h3>
                      <p className="text-[#E5DBB2] font-mono text-xs sm:text-sm font-bold mb-4">
                        // {project.tagline}
                      </p>

                      <p className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 text-xs font-mono font-bold bg-[#1E1A4D] text-white border-2 border-[#3B3663]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2 border-white/10">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playClickSound();
                          setSelectedProject(project);
                        }}
                        className="neo-btn inline-flex items-center gap-2 px-6 py-2.5 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-xs sm:text-sm font-display font-black tracking-wider border-2 border-white shadow-neo-white"
                      >
                        <span>DEEP DIVE ARCHITECTURE</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            playClickSound();
                          }}
                          className="neo-btn inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E1A4D] hover:bg-[#282363] text-white border-2 border-[#3B3663] text-xs sm:text-sm font-mono font-bold shadow-neo-indigo"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>SOURCE CODE</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Image / Visual Preview */}
                  <div className="lg:col-span-5 relative bg-[#121024] overflow-hidden min-h-[220px] lg:min-h-full flex items-center justify-center p-6 border-t-3 lg:border-t-0 lg:border-l-3 border-white">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover border-2 border-white shadow-neo-white"
                      loading="lazy"
                    />
                    <div className="absolute bottom-4 right-4 bg-black px-3 py-1 border-2 border-[#9810FA] text-[10px] font-mono font-black text-white uppercase shadow-neo-purple">
                      FEATURED SYSTEM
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
              className="neo-card-hover bg-[#0c0b16] border-3 border-white shadow-neo-white overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-56 overflow-hidden border-b-3 border-white">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 font-mono text-xs font-black bg-black text-[#9810FA] border-2 border-white uppercase shadow-neo-white">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-black text-white uppercase mb-1">{project.title}</h3>
                  <p className="text-[#E5DBB2] font-mono text-xs font-bold mb-3">// {project.tagline}</p>
                  <p className="text-zinc-300 font-sans text-sm leading-relaxed mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 text-[11px] font-mono font-bold bg-[#1E1A4D] text-white border border-[#3B3663]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t-2 border-white/10">
                  <button
                    onClick={() => {
                      playClickSound();
                      setSelectedProject(project);
                    }}
                    className="neo-btn flex-1 py-3 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-xs font-display font-black tracking-wider text-center border-2 border-white shadow-neo-white uppercase"
                  >
                    View Details
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playClickSound()}
                      className="neo-btn p-3 bg-[#121024] hover:bg-[#1E1A4D] text-white border-2 border-[#3B3663] shadow-neo-indigo"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0c0b16] border-3 border-white p-6 sm:p-8 shadow-neo-card-purple">
            
            {/* Close Button */}
            <button
              onClick={() => {
                playClickSound();
                setSelectedProject(null);
              }}
              className="neo-btn absolute top-5 right-5 p-2 bg-[#9810FA] text-black hover:bg-[#B04BFF] border-2 border-white shadow-neo-white"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="inline-block px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white mb-3 shadow-neo-white uppercase">
                {selectedProject.category}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase">{selectedProject.title}</h2>
              <p className="text-[#E5DBB2] font-mono text-sm font-bold mt-1">// {selectedProject.tagline}</p>
            </div>

            {/* Long Description */}
            <div className="space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
              <div>
                <h4 className="font-mono text-xs font-black text-white uppercase tracking-wider mb-2 bg-[#1E1A4D] inline-block px-2 py-0.5 border border-[#3B3663]">
                  // PROJECT OVERVIEW & SCOPE
                </h4>
                <p>{selectedProject.longDescription}</p>
              </div>

              {/* Key Architecture Highlights */}
              <div className="p-5 bg-[#121024] border-2 border-white shadow-neo-white">
                <h4 className="font-mono text-xs font-black text-[#9810FA] uppercase tracking-wider mb-3">
                  // CORE ARCHITECTURAL HIGHLIGHTS
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.architecture.map((arch, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span className="font-mono">{arch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Metrics */}
              <div>
                <h4 className="font-mono text-xs font-black text-white uppercase tracking-wider mb-2 bg-[#1E1A4D] inline-block px-2 py-0.5 border border-[#3B3663]">
                  // MEASURED IMPACT & PERFORMANCE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedProject.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="p-3 bg-[#1E1A4D] border-2 border-[#E5DBB2] text-xs font-mono font-bold text-white shadow-neo-beige">
                      ⚡ {metric}
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t-2 border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="neo-btn inline-flex items-center gap-2 px-6 py-3 bg-[#9810FA] text-black text-xs sm:text-sm font-display font-black border-2 border-white shadow-neo-white uppercase"
                  >
                    <span>View Live Demo</span>
                    <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="neo-btn inline-flex items-center gap-2 px-6 py-3 bg-[#1E1A4D] hover:bg-[#282363] text-white text-xs sm:text-sm font-mono font-bold border-2 border-[#3B3663] shadow-neo-indigo"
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
