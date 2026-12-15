import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/[]*#';

export function useScrambleText(original: string) {
  const [display, setDisplay] = useState(original);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(original);
  }, [original]);

  const trigger = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    let frame = 0;
    const totalFrames = Math.max(12, original.length * 1.4);

    const step = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * original.length);
      let next = '';
      for (let i = 0; i < original.length; i++) {
        const ch = original[i];
        if (ch === ' ' || ch === '[' || ch === ']' || ch === '·') {
          next += ch;
        } else if (i < resolvedCount) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(next);
      if (frame < totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(original);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [original]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { display, trigger };
}

interface ScrambleTextProps {
  text: string;
  className?: string;
}

export function ScrambleText({ text, className }: ScrambleTextProps) {
  const { display, trigger } = useScrambleText(text);
  return (
    <span className={className} onMouseEnter={trigger} onFocus={trigger}>
      {display}
    </span>
  );
}
