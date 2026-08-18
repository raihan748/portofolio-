import React, { useState, useEffect } from 'react';
import { MessageSquarePlus, Heart, Pin, Sparkles, X, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { initialStickyNotes } from '../data/portfolioData';
import { StickyNote } from '../data/types';

const colorStyles: Record<string, { bg: string; border: string; text: string; pin: string; badge: string }> = {
  violet: {
    bg: 'bg-[#1e1035]',
    border: 'border-[#9810FA]/50',
    text: 'text-violet-100',
    pin: 'text-[#9810FA]',
    badge: 'bg-[#9810FA]/20 text-[#9810FA]',
  },
  yellow: {
    bg: 'bg-[#292414]',
    border: 'border-amber-400/50',
    text: 'text-amber-100',
    pin: 'text-amber-400',
    badge: 'bg-amber-400/20 text-amber-300',
  },
  emerald: {
    bg: 'bg-[#0f291e]',
    border: 'border-emerald-500/50',
    text: 'text-emerald-100',
    pin: 'text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-300',
  },
  cyan: {
    bg: 'bg-[#0e2538]',
    border: 'border-cyan-400/50',
    text: 'text-cyan-100',
    pin: 'text-cyan-400',
    badge: 'bg-cyan-400/20 text-cyan-300',
  },
  amber: {
    bg: 'bg-[#2b1b14]',
    border: 'border-orange-400/50',
    text: 'text-orange-100',
    pin: 'text-orange-400',
    badge: 'bg-orange-400/20 text-orange-300',
  },
};

export const StickyNoteWall: React.FC = () => {
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  // Form states
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [content, setContent] = useState('');
  const [colorScheme, setColorScheme] = useState<StickyNote['colorScheme']>('violet');

  // Load from localStorage or initial
  useEffect(() => {
    const saved = localStorage.getItem('raihan_portfolio_sticky_notes');
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch {
        setNotes(initialStickyNotes);
      }
    } else {
      setNotes(initialStickyNotes);
    }
  }, []);

  const saveNotes = (updated: StickyNote[]) => {
    setNotes(updated);
    localStorage.setItem('raihan_portfolio_sticky_notes', JSON.stringify(updated));
  };

  const handleLike = (id: string) => {
    if (likedIds[id]) return;

    setLikedIds((prev) => ({ ...prev, [id]: true }));
    const updated = notes.map((n) => (n.id === id ? { ...n, likes: n.likes + 1 } : n));
    saveNotes(updated);

    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#9810FA', '#E5DBB2', '#38BDF8'],
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newNote: StickyNote = {
      id: `custom-${Date.now()}`,
      author: author.trim(),
      role: role.trim() || 'Visitor / Collaborator',
      avatar: author.slice(0, 2).toUpperCase(),
      content: content.trim(),
      date: 'Just now',
      colorScheme,
      likes: 1,
      rotation: Math.floor(Math.random() * 7) - 3, // -3 to +3 deg
    };

    const updated = [newNote, ...notes];
    saveNotes(updated);

    // Reset and close
    setAuthor('');
    setRole('');
    setContent('');
    setIsModalOpen(false);

    // Confetti celebration
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#9810FA', '#E5DBB2', '#34D399', '#38BDF8'],
    });
  };

  return (
    <section id="wall" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[#9810FA]/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-[#9810FA] tracking-widest uppercase">// 05. SOCIAL PROOF & COMMUNITY</span>
        <div className="h-px w-16 bg-[#9810FA]/40"></div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-tight">
            STICKY NOTE <span className="text-[#9810FA]">WALL</span>.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
            Live words, peer reviews, and thoughts pinned by visitors & collaborators. Leave your mark!
          </p>
        </div>

        {/* Add Note Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9810FA] hover:bg-[#a825ff] text-white text-xs sm:text-sm font-bold glow-primary transition-all duration-200 hover:scale-105 active:scale-95 self-start md:self-auto"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>Pin a Note on Wall</span>
        </button>
      </div>

      {/* Sticky Notes Masonry Wall Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => {
          const style = colorStyles[note.colorScheme] || colorStyles.violet;
          const isLiked = !!likedIds[note.id];

          return (
            <div
              key={note.id}
              style={{ transform: `rotate(${note.rotation}deg)` }}
              className={`sticky-note relative p-6 rounded-2xl border ${style.bg} ${style.border} shadow-lg backdrop-blur-sm flex flex-col justify-between min-h-[220px] transition-all`}
            >
              {/* Pushpin Top Center */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                <Pin className={`w-6 h-6 ${style.pin} fill-current drop-shadow-md`} />
              </div>

              <div>
                {/* Note Author Header */}
                <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-black/40 border border-white/20 flex items-center justify-center font-mono text-xs font-bold text-white">
                      {note.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white font-mono">{note.author}</div>
                      <div className="text-[11px] text-zinc-400 font-sans">{note.role}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${style.badge}`}>
                    {note.date}
                  </span>
                </div>

                {/* Content */}
                <p className={`text-sm sm:text-base leading-relaxed ${style.text} font-sans`}>
                  "{note.content}"
                </p>
              </div>

              {/* Bottom Actions (Likes) */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  VERIFIED NOTE
                </span>

                <button
                  onClick={() => handleLike(note.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all ${
                    isLiked
                      ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                      : 'bg-black/30 hover:bg-black/60 text-zinc-300 hover:text-white border border-white/10'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{note.likes}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* PIN A NOTE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0b16] border border-[#9810FA] p-6 sm:p-8 shadow-[0_0_50px_rgba(152,16,250,0.35)]">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#1E1A4D] text-zinc-300 hover:text-white border border-[#3B3663]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#9810FA]" />
              <h3 className="text-xl font-bold text-white font-mono uppercase">Pin a Note for Raihan</h3>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm mb-6">
              Write feedback, a recommendation, or just say hi. Your note will appear immediately on the wall!
            </p>

            <form onSubmit={handleAddNote} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-medium text-zinc-300 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-300 mb-1">
                  Your Role / Company
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tech Lead @ Startup"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-300 mb-1">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your thoughts about Raihan's work or leave a shoutout..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] transition-colors resize-none"
                />
              </div>

              {/* Color Scheme Picker */}
              <div>
                <label className="block text-xs font-mono font-medium text-zinc-300 mb-2">
                  Select Sticky Note Color
                </label>
                <div className="flex items-center gap-3">
                  {(['violet', 'cyan', 'emerald', 'yellow', 'amber'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColorScheme(c)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        colorScheme === c ? 'scale-125 ring-2 ring-[#9810FA]' : 'opacity-70 hover:opacity-100'
                      } ${
                        c === 'violet'
                          ? 'bg-[#9810FA] border-white/40'
                          : c === 'cyan'
                          ? 'bg-cyan-400 border-white/40'
                          : c === 'emerald'
                          ? 'bg-emerald-400 border-white/40'
                          : c === 'yellow'
                          ? 'bg-yellow-400 border-white/40'
                          : 'bg-orange-400 border-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-[#121024] text-zinc-300 hover:text-white border border-[#27273A] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9810FA] hover:bg-[#a825ff] text-white text-xs font-bold glow-primary"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Pin Note Now</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </section>
  );
};
