import React, { useState, useEffect } from 'react';
import { MessageSquarePlus, Heart, Pin, Sparkles, X, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { initialStickyNotes } from '../data/portfolioData';
import { StickyNote } from '../data/types';

const colorStyles: Record<string, { bg: string; border: string; text: string; pin: string; badge: string; shadow: string }> = {
  violet: {
    bg: 'bg-[#9810FA]',
    border: 'border-white',
    text: 'text-black font-semibold',
    pin: 'text-white',
    badge: 'bg-black text-white border border-white',
    shadow: 'shadow-neo-white',
  },
  yellow: {
    bg: 'bg-[#FBBF24]',
    border: 'border-white',
    text: 'text-black font-semibold',
    pin: 'text-black',
    badge: 'bg-black text-amber-300 border border-white',
    shadow: 'shadow-neo-white',
  },
  emerald: {
    bg: 'bg-[#34D399]',
    border: 'border-white',
    text: 'text-black font-semibold',
    pin: 'text-black',
    badge: 'bg-black text-emerald-300 border border-white',
    shadow: 'shadow-neo-white',
  },
  cyan: {
    bg: 'bg-[#38BDF8]',
    border: 'border-white',
    text: 'text-black font-semibold',
    pin: 'text-black',
    badge: 'bg-black text-cyan-300 border border-white',
    shadow: 'shadow-neo-white',
  },
  amber: {
    bg: 'bg-[#FB923C]',
    border: 'border-white',
    text: 'text-black font-semibold',
    pin: 'text-black',
    badge: 'bg-black text-orange-200 border border-white',
    shadow: 'shadow-neo-white',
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
      particleCount: 35,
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
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // 05. SOCIAL PROOF & COMMUNITY
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
            STICKY NOTE <span className="text-black bg-[#FBBF24] px-3 py-0.5 border-2 border-white shadow-neo-white">WALL</span>.
          </h2>
          <p className="text-zinc-300 font-mono text-sm sm:text-base mt-3 max-w-xl">
            Live words, peer reviews, and thoughts pinned by visitors & collaborators. Leave your mark!
          </p>
        </div>

        {/* Add Note Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="neo-btn inline-flex items-center gap-2 px-6 py-3.5 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-xs sm:text-sm font-display font-black tracking-wider border-3 border-white shadow-neo-white uppercase self-start md:self-auto"
        >
          <MessageSquarePlus className="w-4 h-4 stroke-[2.5]" />
          <span>PIN A NOTE ON WALL</span>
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
              className={`sticky-note-neo relative p-6 border-3 ${style.bg} ${style.border} ${style.shadow} flex flex-col justify-between min-h-[220px]`}
            >
              {/* Pushpin Top Center */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                <Pin className={`w-7 h-7 ${style.pin} fill-current drop-shadow-md stroke-[2.5]`} />
              </div>

              <div>
                {/* Note Author Header */}
                <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-black text-white border-2 border-white flex items-center justify-center font-mono text-xs font-black">
                      {note.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-black text-black font-display uppercase">{note.author}</div>
                      <div className="text-[11px] text-black/80 font-mono font-bold">{note.role}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 text-[10px] font-mono font-black ${style.badge}`}>
                    {note.date}
                  </span>
                </div>

                {/* Content */}
                <p className={`text-sm sm:text-base leading-relaxed ${style.text} font-sans`}>
                  "{note.content}"
                </p>
              </div>

              {/* Bottom Actions (Likes) */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t-2 border-black/20">
                <span className="text-[10px] font-mono font-black text-black uppercase tracking-wider">
                  [ VERIFIED NOTE ]
                </span>

                <button
                  onClick={() => handleLike(note.id)}
                  className={`neo-btn flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-black border-2 border-black ${
                    isLiked
                      ? 'bg-black text-red-400'
                      : 'bg-white text-black hover:bg-black hover:text-white'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 stroke-[2.5] ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{note.likes}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* PIN A NOTE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg bg-[#0c0b16] border-3 border-white p-6 sm:p-8 shadow-neo-card-purple">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="neo-btn absolute top-5 right-5 p-2 bg-[#9810FA] text-black hover:bg-[#B04BFF] border-2 border-white shadow-neo-white"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#9810FA] stroke-[2.5]" />
              <h3 className="text-xl font-black text-white font-display uppercase tracking-wide">PIN A NOTE FOR RAIHAN</h3>
            </div>
            <p className="text-zinc-300 font-mono text-xs sm:text-sm mb-6">
              Write feedback, a recommendation, or just say hi. Your note will appear immediately on the wall!
            </p>

            <form onSubmit={handleAddNote} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-white mb-1 uppercase">
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-white mb-1 uppercase">
                  YOUR ROLE / COMPANY
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tech Lead @ Startup"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-white mb-1 uppercase">
                  YOUR MESSAGE *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your thoughts about Raihan's work or leave a shoutout..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-colors resize-none"
                />
              </div>

              {/* Color Scheme Picker */}
              <div>
                <label className="block text-xs font-mono font-bold text-white mb-2 uppercase">
                  SELECT STICKY NOTE COLOR
                </label>
                <div className="flex items-center gap-3">
                  {(['violet', 'yellow', 'emerald', 'cyan', 'amber'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColorScheme(c)}
                      className={`w-8 h-8 border-2 border-white transition-transform ${
                        colorScheme === c ? 'scale-125 shadow-neo-white ring-2 ring-white' : 'opacity-70 hover:opacity-100'
                      } ${
                        c === 'violet'
                          ? 'bg-[#9810FA]'
                          : c === 'cyan'
                          ? 'bg-[#38BDF8]'
                          : c === 'emerald'
                          ? 'bg-[#34D399]'
                          : c === 'yellow'
                          ? 'bg-[#FBBF24]'
                          : 'bg-[#FB923C]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="neo-btn px-5 py-2.5 bg-[#121024] text-white border-2 border-[#3B3663] text-xs font-mono font-bold"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="neo-btn inline-flex items-center gap-2 px-6 py-2.5 bg-[#9810FA] text-black text-xs font-display font-black border-2 border-white shadow-neo-white uppercase"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>PIN NOTE NOW</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </section>
  );
};
