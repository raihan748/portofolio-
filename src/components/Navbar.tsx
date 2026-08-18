import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Sparkles, FileText, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onOpenCv: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCv }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['about', 'skills', 'projects', 'journey', 'wall', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'STACK', href: '#skills', id: 'skills' },
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'JOURNEY', href: '#journey', id: 'journey' },
    { label: 'WALL', href: '#wall', id: 'wall' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#050508]/95 backdrop-blur-md border-b-[2.5px] border-[#27273A] py-3 shadow-[0_8px_0_0_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Neobrutalist Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-2 text-lg font-black tracking-tight text-white neo-btn"
        >
          <div className="w-9 h-9 rounded-none bg-[#9810FA] text-black flex items-center justify-center border-2 border-white shadow-neo-white transition-all group-hover:bg-[#B04BFF]">
            <Terminal className="w-5 h-5 text-black stroke-[2.5]" />
          </div>
          <span className="font-display font-black tracking-wider text-base sm:text-lg">
            <span className="text-white">{personalInfo.name}</span>
            <span className="text-[#9810FA]">.DEV</span>
          </span>
          <span className="inline-block w-2.5 h-2.5 bg-[#9810FA] border border-white animate-pulse"></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#0c0b16] border-2 border-[#3B3663] shadow-neo-indigo">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`px-3.5 py-1.5 text-xs font-mono font-bold tracking-wider transition-all ${
                activeSection === link.id
                  ? 'bg-[#9810FA] text-black border-2 border-white shadow-neo-white font-black'
                  : 'text-zinc-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenCv}
            className="neo-btn flex items-center gap-1.5 px-4 py-2 bg-[#1E1A4D] hover:bg-[#282363] text-white border-2 border-[#E5DBB2] text-xs font-mono font-black shadow-neo-beige"
          >
            <FileText className="w-3.5 h-3.5 text-[#E5DBB2]" />
            <span>CV / RESUME</span>
          </button>

          <a
            href="#contact"
            className="neo-btn inline-flex items-center gap-1.5 px-5 py-2 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-xs font-display font-black tracking-wider border-2 border-white shadow-neo-white"
          >
            <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>LET'S TALK</span>
            <ArrowUpRight className="w-4 h-4 ml-0.5 stroke-[2.5]" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenCv}
            className="p-2 bg-[#1E1A4D] text-white border-2 border-[#E5DBB2] text-xs font-mono font-bold shadow-neo-beige"
            aria-label="View CV"
          >
            <FileText className="w-4 h-4 text-[#E5DBB2]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-[#9810FA] text-black border-2 border-white shadow-neo-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0b16] border-b-4 border-[#9810FA] px-4 pt-4 pb-6 mt-3 shadow-2xl animate-in fade-in duration-150">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 text-sm font-mono font-bold tracking-wider border-2 ${
                  activeSection === link.id
                    ? 'bg-[#9810FA] text-black border-white shadow-neo-white font-black'
                    : 'text-zinc-200 border-[#27273A] hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t-2 border-[#27273A] flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCv();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1E1A4D] text-white text-xs font-mono font-black border-2 border-[#E5DBB2] shadow-neo-beige"
              >
                <FileText className="w-4 h-4 text-[#E5DBB2]" />
                <span>VIEW FULL CV / RESUME</span>
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#9810FA] text-black text-xs font-display font-black tracking-wider border-2 border-white shadow-neo-white"
              >
                <Sparkles className="w-4 h-4 stroke-[2.5]" />
                <span>CONTACT RAIHAN</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
