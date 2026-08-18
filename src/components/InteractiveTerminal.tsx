import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Cpu, ShieldCheck, CornerDownLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, projectsData, skillCategories } from '../data/portfolioData';
import { playClickSound, playSuccessFanfare } from '../utils/audio';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string | React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'welcome-1',
      type: 'system',
      content: '⚡ RAIHAN OS v2.4.0 (Interactive Developer Shell Initialized)',
    },
    {
      id: 'welcome-2',
      type: 'system',
      content: 'Type "help" to see available commands or click suggested pills below.',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    playClickSound();
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);

    const newLines: TerminalLine[] = [
      ...lines,
      { id: `input-${Date.now()}`, type: 'input', content: `❯ ${trimmed}` },
    ];

    const lower = trimmed.toLowerCase();

    if (lower === 'help') {
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        content: (
          <div className="space-y-1 text-xs font-mono">
            <div className="text-[#9810FA] font-bold">AVAILABLE COMMANDS:</div>
            <div><span className="text-[#E5DBB2] font-bold">skills</span> — Display full technical stack & proficiency</div>
            <div><span className="text-[#E5DBB2] font-bold">projects</span> — List top engineering projects</div>
            <div><span className="text-[#E5DBB2] font-bold">whoami</span> — Display developer profile & status</div>
            <div><span className="text-[#E5DBB2] font-bold">hire</span> — Check availability & initialize hiring dispatch</div>
            <div><span className="text-[#E5DBB2] font-bold">matrix</span> — Toggle cyber matrix particle boost</div>
            <div><span className="text-[#E5DBB2] font-bold">clear</span> — Wipe terminal history</div>
          </div>
        ),
      });
    } else if (lower === 'skills') {
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        content: (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            {skillCategories.map((c, i) => (
              <div key={i} className="p-2 bg-[#121024] border border-[#3B3663]">
                <div className="text-[#9810FA] font-bold uppercase">{c.title}</div>
                <div className="text-zinc-300">{c.skills.map((s) => s.name).join(', ')}</div>
              </div>
            ))}
          </div>
        ),
      });
    } else if (lower === 'projects') {
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        content: (
          <div className="space-y-1.5 text-xs font-mono">
            {projectsData.map((p, i) => (
              <div key={i} className="text-zinc-300">
                <span className="text-[#9810FA] font-bold">0{i + 1}.</span>{' '}
                <strong className="text-white uppercase">{p.title}</strong> — {p.tagline}
              </div>
            ))}
          </div>
        ),
      });
    } else if (lower === 'whoami' || lower === 'neofetch') {
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        content: (
          <div className="font-mono text-xs text-zinc-300 space-y-1">
            <div className="text-[#9810FA] font-bold">USER: {personalInfo.fullName}</div>
            <div>ROLE: {personalInfo.role}</div>
            <div>LOCATION: {personalInfo.location}</div>
            <div>STATUS: <span className="text-emerald-400 font-bold">{personalInfo.status}</span></div>
            <div>EMAIL: {personalInfo.email}</div>
          </div>
        ),
      });
    } else if (lower === 'hire') {
      playSuccessFanfare();
      confetti({
        particleCount: 100,
        spread: 100,
        colors: ['#9810FA', '#E5DBB2', '#34D399', '#38BDF8'],
      });
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        content: (
          <div className="text-xs font-mono text-emerald-400 font-bold">
            🎉 INITIATING COLLABORATION DISPATCH: Raihan is open for internships & high-impact projects! Scrolling to contact section...
          </div>
        ),
      });
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 700);
    } else if (lower === 'matrix') {
      playSuccessFanfare();
      confetti({
        particleCount: 80,
        spread: 120,
        colors: ['#34D399', '#00FF66'],
      });
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        content: <span className="text-emerald-400 font-mono text-xs">⚡ Matrix hyperdrive engaged! Cursor particle field amplified.</span>,
      });
    } else if (lower === 'clear') {
      setLines([]);
      setInputVal('');
      return;
    } else {
      newLines.push({
        id: `err-${Date.now()}`,
        type: 'error',
        content: `Command not recognized: "${trimmed}". Type "help" for a list of valid commands.`,
      });
    }

    setLines(newLines);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIdx !== -1) {
        const nextIdx = historyIdx + 1;
        if (nextIdx >= history.length) {
          setHistoryIdx(-1);
          setInputVal('');
        } else {
          setHistoryIdx(nextIdx);
          setInputVal(history[nextIdx] || '');
        }
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="w-full max-w-3xl rounded-none border-3 border-white bg-[#0c0b16] p-4 sm:p-6 shadow-neo-card text-left relative overflow-hidden cursor-text"
    >
      {/* Chrome Bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#27273A]">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 bg-red-500 border border-black"></div>
          <div className="w-3.5 h-3.5 bg-yellow-500 border border-black"></div>
          <div className="w-3.5 h-3.5 bg-green-500 border border-black"></div>
          <span className="ml-2 font-mono text-xs font-bold text-zinc-300 flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-[#9810FA]" />
            raihan@interactive-cli:~
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-[11px] font-bold bg-[#9810FA] text-black border border-white">
            <Cpu className="w-3.5 h-3.5" /> Node v24
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-[11px] font-bold bg-emerald-400 text-black border border-white">
            <ShieldCheck className="w-3.5 h-3.5" /> Interactive
          </span>
        </div>
      </div>

      {/* Suggested Quick Commands */}
      <div className="flex flex-wrap items-center gap-1.5 mb-4 pb-3 border-b border-white/10">
        <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase mr-1">Try:</span>
        {['help', 'skills', 'projects', 'whoami', 'hire', 'matrix'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCommand(cmd);
            }}
            className="neo-btn px-2 py-0.5 bg-[#1E1A4D] hover:bg-[#9810FA] text-zinc-200 hover:text-black border border-[#3B3663] hover:border-white text-[11px] font-mono font-bold"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Log */}
      <div className="font-mono text-xs sm:text-sm text-zinc-200 space-y-2.5 max-h-52 overflow-y-auto pr-2">
        {lines.map((l) => (
          <div key={l.id} className="leading-relaxed">
            {l.type === 'input' && (
              <div className="flex items-center gap-2 text-zinc-200 font-bold">
                <span className="text-[#9810FA] text-base">❯</span>
                <span>{l.content}</span>
              </div>
            )}
            {l.type === 'system' && <div className="text-zinc-400">{l.content}</div>}
            {l.type === 'output' && <div className="pl-4 text-zinc-200">{l.content}</div>}
            {l.type === 'error' && <div className="pl-4 text-red-400 font-bold">{l.content}</div>}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Active Command Input Line */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10 font-mono text-xs sm:text-sm">
        <span className="text-[#9810FA] font-black text-base animate-pulse">❯</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type a command (e.g. 'help', 'skills', 'hire')..."
          className="flex-1 bg-transparent text-white font-mono focus:outline-none placeholder:text-zinc-600"
          autoComplete="off"
          spellCheck="false"
        />
        <button
          type="button"
          onClick={() => handleCommand(inputVal)}
          className="p-1 bg-[#1E1A4D] text-[#E5DBB2] border border-[#3B3663] hover:bg-[#9810FA] hover:text-black"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
