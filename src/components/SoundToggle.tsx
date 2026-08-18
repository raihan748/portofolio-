import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { toggleSound, isSoundEnabled, playClickSound } from '../utils/audio';

export const SoundToggle: React.FC = () => {
  const [enabled, setEnabled] = useState(isSoundEnabled());

  const handleToggle = () => {
    const next = toggleSound();
    setEnabled(next);
    if (next) {
      playClickSound();
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`neo-btn fixed bottom-5 left-5 z-40 p-2.5 bg-[#0c0b16] border-2 ${
        enabled ? 'border-[#9810FA] text-[#9810FA] shadow-neo-purple' : 'border-zinc-600 text-zinc-500 shadow-neo-indigo'
      } flex items-center gap-1.5 font-mono text-xs font-bold uppercase transition-all`}
      aria-label="Toggle Sound Effects"
      title="Toggle Cyberpunk Sound FX (or press 'M')"
    >
      {enabled ? (
        <>
          <Volume2 className="w-4 h-4 stroke-[2.5]" />
          <span className="hidden sm:inline">SFX: ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 stroke-[2.5]" />
          <span className="hidden sm:inline">SFX: OFF</span>
        </>
      )}
    </button>
  );
};
