import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBanner } from './components/MarqueeBanner';
import { AboutSection } from './components/AboutSection';
import { TechStack } from './components/TechStack';
import { StackedProjects } from './components/StackedProjects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { StickyNoteWall } from './components/StickyNoteWall';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';

export const App: React.FC = () => {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050508] text-white flex flex-col selection:bg-[#9810FA] selection:text-white">
      {/* Navigation */}
      <Navbar onOpenCv={() => setIsCvOpen(true)} />

      {/* Main Content Flow */}
      <main className="flex-1">
        {/* 00. Hero Section */}
        <Hero onOpenCv={() => setIsCvOpen(true)} />

        {/* Dynamic Infinite Marquee Ribbon */}
        <MarqueeBanner />

        {/* 01. About & Philosophy & Impact Stats */}
        <AboutSection />

        {/* 02. Tech Stack & Arsenal */}
        <TechStack />

        {/* 03. Stacked Projects Deck (Signature) */}
        <StackedProjects />

        {/* 04. Experience & Journey Timeline */}
        <ExperienceTimeline />

        {/* 05. Sticky Note Wall / Social Proof (Signature) */}
        <StickyNoteWall />

        {/* 06. Contact & Conversion */}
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
