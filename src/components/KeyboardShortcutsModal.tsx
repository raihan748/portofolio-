import React, { useState, useEffect } from 'react';
import { Command, X, Keyboard } from 'lucide-react';
import { playClickSound, toggleSound } from '../utils/audio';

interface KeyboardShortcutsProps {
  onOpenCv: () => void;
  onNextProject?: () => void;
  onPrevProject?: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsProps> = ({
  onOpenCv,
  onNextProject,
  onPrevProject,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      const key = e.key.toLowerCase();

      if (key === '?' || (e.shiftKey && key === '/')) {
        e.preventDefault();
        playClickSound();
        setIsOpen((prev) => !prev);
      } else if (key === 'r') {
        e.preventDefault();
        playClickSound();
        onOpenCv();
      } else if (key === 'c') {
        e.preventDefault();
        playClickSound();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'j' || e.key === 'ArrowRight') {
        if (onNextProject) {
          playClickSound();
          onNextProject();
        }
      } else if (key === 'k' || e.key === 'ArrowLeft') {
        if (onPrevProject) {
          playClickSound();
          onPrevProject();
        }
      } else if (key === 'm') {
        toggleSound();
      } else if (key === 'escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenCv, onNextProject, onPrevProject]);

  const shortcuts = [
    { key: '?', desc: 'Toggle keyboard shortcuts menu' },
    { key: 'J / →', desc: 'Next project in deck' },
    { key: 'K / ←', desc: 'Previous project in deck' },
    { key: 'R', desc: 'Open interactive CV / Resume' },
    { key: 'C', desc: 'Jump to Contact form' },
    { key: 'M', desc: 'Toggle sound effects (SFX)' },
    { key: 'Esc', desc: 'Close open modals' },
  ];

  return (
    <>
      {/* Floating Bottom Right Badge */}
      <button
        onClick={() => {
          playClickSound();
          setIsOpen(true);
        }}
        className="neo-btn fixed bottom-5 right-5 z-40 p-2.5 bg-[#0c0b16] border-2 border-white text-white shadow-neo-white flex items-center gap-1.5 font-mono text-xs font-bold uppercase transition-all"
        title="Keyboard Shortcuts (press '?')"
      >
        <Keyboard className="w-4 h-4 text-[#9810FA] stroke-[2.5]" />
        <span className="hidden sm:inline">KEYS: '?'</span>
      </button>

      {/* Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-md bg-[#0c0b16] border-3 border-white p-6 shadow-neo-card-purple">
            <button
              onClick={() => setIsOpen(false)}
              className="neo-btn absolute top-4 right-4 p-1.5 bg-[#9810FA] text-black border-2 border-white shadow-neo-white"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Command className="w-5 h-5 text-[#9810FA] stroke-[2.5]" />
              <h3 className="text-lg font-display font-black text-white uppercase tracking-wider">
                KEYBOARD SHORTCUTS
              </h3>
            </div>
            <p className="text-zinc-400 font-mono text-xs mb-5">
              Navigate this portfolio at developer terminal speed.
            </p>

            <div className="space-y-2.5 font-mono text-xs">
              {shortcuts.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 bg-[#121024] border border-[#3B3663]"
                >
                  <span className="text-zinc-300">{s.desc}</span>
                  <kbd className="px-2 py-0.5 bg-[#9810FA] text-black font-black border border-white shadow-neo-white">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 text-center font-mono text-[11px] text-zinc-500">
              PRESS <span className="text-[#E5DBB2]">ESC</span> TO DISMISS
            </div>
          </div>
        </div>
      )}
    </>
  );
};
