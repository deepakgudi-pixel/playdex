import { useEffect, useRef, useState } from 'react';
import { ABOUT_ROLES } from '../data/retroGamesData';
import { FieldCanvas } from './three/FieldCanvas';
import { ScrambleText } from './ScrambleText';

const STATEMENT_WORDS: { text: string; accent?: boolean }[] = [
  { text: 'AMID' },
  { text: 'THE' },
  { text: 'ENDLESS' },
  { text: '(LIVE-SERVICE' , accent: true },
  { text: 'GRIND),', accent: true },
  { text: 'WE' },
  { text: 'LONG' },
  { text: 'FOR' },
  { text: 'WORLDS' },
  { text: 'PRESSED' },
  { text: 'ON' },
  { text: 'DISC,' },
  { text: 'A' },
  { text: 'TIME' },
  { text: 'OF' },
  { text: 'PURE' },
  { text: '(WONDER).', accent: true },
  { text: 'HERE' },
  { text: 'WE' },
  { text: 'BOOT' },
  { text: 'UP' },
  { text: 'TOGETHER,' },
  { text: 'REPLAY' },
  { text: '&' },
  { text: 'HONOR' },
  { text: 'THE' },
  { text: 'STORIES' },
  { text: 'OF' },
  { text: 'A' },
  { text: 'GOLDEN' },
  { text: 'DECADE.' },
  { text: 'GAMING' },
  { text: 'IS' },
  { text: 'NOT' },
  { text: 'MERELY' },
  { text: 'A' },
  { text: 'HOBBY.' },
  { text: 'IT' },
  { text: 'IS' },
  { text: 'A' },
  { text: '(WAY', accent: true },
  { text: 'OF', accent: true },
  { text: 'LIFE).', accent: true },
  { text: 'TREASURED.' },
];

export function AboutSection({
  onNavigateSection,
}: {
  onNavigateSection: (id: string) => void;
}) {
  const topRef = useRef<HTMLDivElement | null>(null);
  const [litRatio, setLitRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!topRef.current) return;
      const rect = topRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - rect.top) / (rect.height + vh * 0.25);
      setLitRatio(Math.max(0, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const litCount = Math.round(litRatio * STATEMENT_WORDS.length);

  return (
    <section id="about" className="hs hs-about" aria-label="About Respawn 2000-2010">
      {/* Pixel-wipe Editorial Statement */}
      <div ref={topRef} className="hs-about__top">
        <p className="d106 hs-about__statement">
          {STATEMENT_WORDS.map((w, i) => {
            const isLit = i < litCount;
            return (
              <span key={i}>
                <span
                  className={`tfx-w ${isLit ? (w.accent ? 'is-accent' : 'is-lit') : ''}`}
                >
                  {w.text}
                </span>{' '}
              </span>
            );
          })}
        </p>

        <div className="hs-about__submedia">
          <img
            src="/images/colossus.jpg"
            alt="Atmospheric 2005 colossus ruins artwork"
            className="hs-about__inset-img film-photo"
            loading="lazy"
          />
          <p className="hs-about__note">
            WE DON&apos;T CHASE RAYTRACED HYPE. WE CELEBRATE EVERY PIXEL,
            LOW-POLY SKYBOX &amp; CRT SCANLINE.
          </p>
        </div>
      </div>

      {/* 3 Giant Concentric Rings */}
      <div className="hs-about__rings" aria-hidden="true">
        <div className="ring-badge ring-badge--1">
          <div className="ring-badge__core" />
        </div>
        <div className="rings__pair">
          <div className="ring-badge ring-badge--2">
            <div className="ring-badge__core" />
          </div>
          <div className="ring-badge ring-badge--3">
            <div className="ring-badge__core" />
          </div>
        </div>
      </div>

      {/* Who Is Included Table */}
      <div className="hs-about__roster">
        <p className="b16" style={{ margin: 0, color: 'rgba(11, 13, 19, 0.58)' }}>
          WE DO NOT STOP AT ONE GENRE OR PLATFORM; WE BELIEVE GREAT GAMES FROM
          2000—2010 SHARE ONE ROOT—FEARLESS EXPERIMENTATION THAT CONNECTS EVERY
          PLAYER.
          <br />
          <br />[ FOR EVERYONE ]
        </p>

        <div>
          <div className="hs-about__who-title">WHO IS IN THIS ARCHIVE</div>
          <img
            src="/images/mgs3.jpg"
            alt="2004 tactical jungle stealth game art"
            className="hs-about__who-img film-photo"
            loading="lazy"
          />
        </div>

        <div className="hs-about__roles-list">
          {ABOUT_ROLES.map((role) => (
            <div key={role} className="d48 hs-about__role-item">
              {role}
            </div>
          ))}
        </div>

        <div className="d48" style={{ textAlign: 'right' }}>
          ALL YOU NEED
          <br />
          IS PLAYER TWO
        </div>
      </div>

      {/* Dual Pill CTAs */}
      <div className="hs-about__pills">
        <button
          type="button"
          className="pill-btn pill-btn--mid"
          onClick={() => onNavigateSection('wall')}
        >
          <span>
            <ScrambleText text="EXPLORE ARCHIVE" />
          </span>
        </button>
        <button
          type="button"
          className="pill-btn pill-btn--accent"
          onClick={() => onNavigateSection('agenda')}
        >
          <span>
            <ScrambleText text="ERA TIMELINE" />
          </span>
        </button>
      </div>

      {/* 3-Column Visual Strip */}
      <div className="hs-about__strip">
        <div className="hs-about__scheme" aria-hidden="true">
          <span style={{ background: '#0B0D13' }} />
          <span style={{ background: '#E4DDD0' }} />
          <span style={{ background: '#0B0D13' }} />
          <span style={{ background: '#23335A' }} />
          <span style={{ background: '#5E6884' }} />
          <span style={{ background: '#C5BBA8' }} />
          <span style={{ background: '#FF5500' }} />
        </div>
        <img
          src="/images/portal.jpg"
          alt="2007 futuristic puzzle test chamber art"
          className="hs-about__strip-photo film-photo"
          loading="lazy"
        />
        <FieldCanvas density={26} shift={3.1} />
      </div>

      {/* Dotrun Marquee + (12) Consoles Header */}
      <div className="hs-about__band">
        <div className="dotrun" aria-hidden="true">
          <div className="dotrun__track">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className={`dotrun__dot ${
                  i % 2 === 0 ? 'dotrun__dot--dark' : 'dotrun__dot--light'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="hs-about__count">
          <h2 className="d106" style={{ margin: 0, fontSize: 'calc(76 * var(--u))' }}>
            (12) CONSOLES
            <br />
            AT RESPAWN
          </h2>
        </div>
      </div>
    </section>
  );
}
