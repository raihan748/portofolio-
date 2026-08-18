import React, { useState } from 'react';
import { CyberCanvas } from './components/CyberCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBanner } from './components/MarqueeBanner';
import { AboutSection } from './components/AboutSection';
import { TechStack } from './components/TechStack';
import { AiAgentSimulator } from './components/AiAgentSimulator';
import { StackedProjects } from './components/StackedProjects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { StickyNoteWall } from './components/StickyNoteWall';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { SoundToggle } from './components/SoundToggle';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';

export const App: React.FC = () => {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050508] text-white flex flex-col selection:bg-[#9810FA] selection:text-black overflow-x-hidden font-sans">
      {/* 60FPS Interactive Particle Grid Matrix */}
      <CyberCanvas />

      {/* Neobrutalist Custom Glowing Cursor Follower */}
      <CustomCursor />

      {/* Sound FX Toggle (Mute / Unmute) */}
      <SoundToggle />

      {/* Keyboard Shortcuts Dialog & Floating Key Helper */}
      <KeyboardShortcutsModal onOpenCv={() => setIsCvOpen(true)} />

      {/* Floating Neobrutalist Navigation */}
      <Navbar onOpenCv={() => setIsCvOpen(true)} />

      {/* Main Narrative & Interactive Showcases */}
      <main className="flex-1 relative z-10">
        {/* 00. Hero with Live Interactive CLI */}
        <Hero onOpenCv={() => setIsCvOpen(true)} />

        {/* Dynamic High-Impact Marquee Ticker */}
        <MarqueeBanner />

        {/* 01. About & Philosophy & 3D Metric Counters */}
        <AboutSection />

        {/* 02. Tech Stack & Matrix */}
        <TechStack />

        {/* 03. Live AI Agentic Orchestration Lab (Interactive) */}
        <AiAgentSimulator />

        {/* 04. Stacked Projects Deck ("Deck of Cards") */}
        <StackedProjects />

        {/* 05. Chronicles of Growth Timeline */}
        <ExperienceTimeline />

        {/* 06. Live Sticky Note Social Proof Wall */}
        <StickyNoteWall />

        {/* 07. Initiate Contact & Terminal Dispatcher */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive CV Modal */}
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
};

export default App;
