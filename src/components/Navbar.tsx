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
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Tech Stack', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Journey', href: '#journey', id: 'journey' },
    { label: 'Social Wall', href: '#wall', id: 'wall' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white transition-transform hover:-translate-y-0.5"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#9810FA] to-[#1E1A4D] flex items-center justify-center border border-[#9810FA]/40 shadow-violet-glow transition-all group-hover:scale-105">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <span className="font-mono tracking-wider text-base">
            <span className="text-white font-extrabold">{personalInfo.name}</span>
            <span className="text-[#9810FA]">.DEV</span>
          </span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#9810FA] animate-pulse"></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#121024]/80 border border-[#27273A] backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium font-mono transition-all duration-200 ${
                activeSection === link.id
                  ? 'bg-[#9810FA] text-white shadow-[0_0_15px_rgba(152,16,250,0.5)]'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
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
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E1A4D]/80 hover:bg-[#1E1A4D] text-zinc-200 hover:text-white border border-[#3B3663] text-xs font-semibold transition-all hover:border-[#9810FA]/50"
          >
            <FileText className="w-3.5 h-3.5 text-[#E5DBB2]" />
            <span>CV / Resume</span>
          </button>

          <a
            href="#contact"
            className="relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9810FA] text-white text-xs font-bold transition-all duration-200 glow-primary glow-primary-hover hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenCv}
            className="p-2 rounded-lg bg-[#1E1A4D] text-zinc-200 border border-[#3B3663] text-xs"
            aria-label="View CV"
          >
            <FileText className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#121024] text-zinc-300 border border-[#27273A] hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-b border-[#27273A] px-4 pt-3 pb-6 mt-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium font-mono transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#9810FA] text-white'
                    : 'text-zinc-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCv();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1E1A4D] text-white text-xs font-semibold border border-[#3B3663]"
              >
                <FileText className="w-4 h-4 text-[#E5DBB2]" />
                <span>View Full CV / Resume</span>
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#9810FA] text-white text-xs font-bold glow-primary"
              >
                <Sparkles className="w-4 h-4" />
                <span>Contact Raihan</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
