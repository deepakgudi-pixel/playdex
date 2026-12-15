import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { ScrambleText } from './ScrambleText';
import { AnimatedEye } from './AnimatedEye';

interface PreloaderHeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigateSection: (id: string) => void;
  scrollProgress: number;
  onBootComplete: () => void;
}

export function PreloaderHeader({
  menuOpen,
  onToggleMenu,
  onNavigateSection,
  scrollProgress,
  onBootComplete,
}: PreloaderHeaderProps) {
  const [phase, setPhase] = useState<'boot' | 'open' | 'done'>('boot');
  const [pct, setPct] = useState(0);
  const [clock, setClock] = useState('19:42 GMT+9');
  const ditherRef = useRef<HTMLCanvasElement | null>(null);

  // Live Tokyo/Akihabara GMT+9 clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Tokyo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setClock(`${fmt} GMT+9`);
      } catch {
        setClock('20:04 GMT+9');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Preloader dither background + 0 -> 100% sequence
  useEffect(() => {
    const canvas = ditherRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const w = 160;
        const h = 90;
        canvas.width = w;
        canvas.height = h;
        const img = ctx.createImageData(w, h);
        for (let i = 0; i < img.data.length; i += 4) {
          const v = Math.random() > 0.5 ? 25 : 10;
          img.data[i] = v;
          img.data[i + 1] = v + 4;
          img.data[i + 2] = v + 12;
          img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
      }
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPct(100);
      setPhase('done');
      onBootComplete();
      return;
    }

    const tOpen = window.setTimeout(() => setPhase('open'), 60);
    let current = 0;
    const stepTimer = window.setInterval(() => {
      current += Math.floor(Math.random() * 14) + 9;
      if (current >= 100) {
        current = 100;
        setPct(100);
        window.clearInterval(stepTimer);
        window.setTimeout(() => {
          setPhase('done');
          onBootComplete();
        }, 280);
      } else {
        setPct(current);
      }
    }, 65);

    return () => {
      window.clearTimeout(tOpen);
      window.clearInterval(stepTimer);
    };
  }, [onBootComplete]);

  const clClasses = ['cl'];
  if (phase === 'open' || phase === 'done') clClasses.push('is-open');
  if (phase === 'done') clClasses.push('is-done');

  return (
    <header className={clClasses.join(' ')} role="banner">
      <div className="cl__backdrop" aria-hidden="true">
        <canvas ref={ditherRef} className="cl__dither" />
      </div>

      <div className="cl__bar">
        {/* Col 1: Brand + Flip Loading -> Clock */}
        <div className="cl__cell cl__cell--brand">
          <div className="cl__row">
            <a
              className="cl__brand"
              href="#hero"
              aria-current="page"
              onClick={(e) => {
                e.preventDefault();
                if (menuOpen) onToggleMenu();
                onNavigateSection('hero');
              }}
            >
              <span className="cl__logo">
                <BrandLogo />
              </span>
              <span className="cl__t">
                <span>RESPAWN</span>
                <span>2000—2010</span>
              </span>
            </a>

            <div className="cl__flip" aria-live="polite">
              <div className="cl__flip-in">
                <div className="cl__flip-face">
                  <div>
                    <div>LOADING</div>
                    <div>{pct}%</div>
                  </div>
                </div>
                <div className="cl__flip-face">
                  <div>
                    <div>AKIHABARA</div>
                    <div>{clock}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Scroll Progress Track + Cursor Eye on Menu Open */}
        <div className="cl__cell cl__cell--track">
          <div
            className="cl__fill"
            style={{
              width: phase === 'done' ? `${Math.round(scrollProgress * 1000) / 10}%` : `${pct}%`,
            }}
          />
          <div className="cl__eye" aria-hidden="true">
            <AnimatedEye lidColor="#F3EFE4" irisColor="#0B0D13" />
          </div>
        </div>

        {/* Col 3: 01 GALLERY / ARCHIVE */}
        <div className="cl__cell cl__cell--nav cl__cell--nav1">
          <a
            className="cl__navlink"
            href="#wall"
            onClick={(e) => {
              e.preventDefault();
              if (menuOpen) onToggleMenu();
              onNavigateSection('wall');
            }}
          >
            <span className="cl__t--num">01</span>
            <span className="cl__navlabel">
              <ScrambleText text="ARCHIVE" />
            </span>
          </a>
        </div>

        {/* Col 4: 02 ABOUT / LORE */}
        <div className="cl__cell cl__cell--nav cl__cell--nav2">
          <a
            className="cl__navlink"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              if (menuOpen) onToggleMenu();
              onNavigateSection('about');
            }}
          >
            <span className="cl__t--num">02</span>
            <span className="cl__navlabel">
              <ScrambleText text="LORE" />
            </span>
          </a>
        </div>

        {/* Far Right: Menu Button (4 dots rotating 45deg) */}
        <button
          type="button"
          className="cl__menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="cmenu-dialog"
          onClick={onToggleMenu}
        >
          <span className="cl__dots" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  );
}
