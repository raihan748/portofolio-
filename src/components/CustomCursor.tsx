import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Only enable on desktop / mouse devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let frame: number;
    let targetX = -100;
    let targetY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('button') ||
          target.closest('a') ||
          target.classList.contains('neo-btn') ||
          target.classList.contains('cursor-pointer'))
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const updateTrailing = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (targetX - prev.x) * 0.25,
        y: prev.y + (targetY - prev.y) * 0.25,
      }));
      frame = requestAnimationFrame(updateTrailing);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    frame = requestAnimationFrame(updateTrailing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Hidden on touchscreens
  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Center sharp dot */}
      <div
        style={{
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`,
        }}
        className={`fixed top-0 left-0 w-2 h-2 bg-[#9810FA] rounded-none border border-white transition-transform duration-75 ${
          isClicking ? 'scale-150 bg-white' : ''
        }`}
      />

      {/* Trailing Neobrutalist Ring */}
      <div
        style={{
          transform: `translate3d(${trailingPos.x - 16}px, ${trailingPos.y - 16}px, 0)`,
        }}
        className={`fixed top-0 left-0 w-8 h-8 rounded-none border-2 border-[#9810FA] transition-all duration-100 ${
          isPointer
            ? 'scale-150 border-white bg-[#9810FA]/20 rotate-45'
            : 'scale-100'
        } ${isClicking ? 'scale-75 bg-[#9810FA]' : ''}`}
      />
    </div>
  );
};
