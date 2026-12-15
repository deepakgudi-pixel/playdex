import { useEffect, useId, useRef, useState } from 'react';

interface AnimatedEyeProps {
  className?: string;
  lidColor?: string;
  irisColor?: string;
}

export function AnimatedEye({
  className,
  lidColor = '#f3efe4',
  irisColor = '#0b0d13',
}: AnimatedEyeProps) {
  const clipId = useId();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 1);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 1);
      const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
      setOffset({ x: clamp(dx * 12, 11), y: clamp(dy * 7, 5) });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    const blinkInterval = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
    }, 3800);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.clearInterval(blinkInterval);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 70 42"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M5.3 21.1 Q34.2 -9.5 63.1 21.1 Q34.2 51.7 5.3 21.1 Z" />
        </clipPath>
      </defs>
      <g
        style={{
          transformOrigin: '34.2px 21.1px',
          transform: blink ? 'scaleY(0.08)' : 'scaleY(1)',
          transition: 'transform 0.11s ease-in-out',
        }}
      >
        <path
          d="M5.3 21.1 Q34.2 -9.5 63.1 21.1 Q34.2 51.7 5.3 21.1 Z"
          fill={lidColor}
        />
        <g clipPath={`url(#${clipId})`}>
          <circle
            cx={34.2 + offset.x}
            cy={21.1 + offset.y}
            r="10.2"
            fill={irisColor}
          />
          <circle
            cx={37.5 + offset.x * 1.05}
            cy={17.5 + offset.y * 1.05}
            r="2.8"
            fill="#ff5500"
          />
        </g>
      </g>
    </svg>
  );
}
