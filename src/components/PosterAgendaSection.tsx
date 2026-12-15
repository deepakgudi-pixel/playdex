import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AGENDA_ERAS, type AgendaEra } from '../data/retroGamesData';
import { PaperStackCanvas } from './three/PaperStackCanvas';
import { FieldCanvas } from './three/FieldCanvas';

function AgendaCarousel({
  era,
  showFieldStrip = false,
}: {
  era: AgendaEra;
  showFieldStrip?: boolean;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const dur = 5000;
    let raf = 0;

    const tick = (now: number) => {
      const p = ((now - start) % dur) / dur;
      setProg(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % era.slides.length);
    }, dur);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, [era.slides.length]);

  const current = era.slides[slideIdx];

  return (
    <div className="agenda__shot">
      <div className="agenda__prog" aria-hidden="true">
        <div
          className="agenda__prog-fill"
          style={{ width: `${Math.round(prog * 100)}%` }}
        />
      </div>

      <div className="agenda__shot-media">
        <img
          src={current.image}
          alt={current.caption}
          className="film-photo"
          loading="lazy"
        />
        <button
          type="button"
          className="agenda__nav agenda__nav--prev"
          aria-label="Previous era slide"
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + era.slides.length) % era.slides.length)
          }
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="agenda__nav agenda__nav--next"
          aria-label="Next era slide"
          onClick={() => setSlideIdx((prev) => (prev + 1) % era.slides.length)}
        >
          <ChevronRight size={18} />
        </button>

        <div
          style={{
            position: 'absolute',
            left: '1rem',
            bottom: '0.85rem',
            background: 'rgba(11, 13, 19, 0.85)',
            color: '#F3EFE4',
            padding: '0.35rem 0.65rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            border: '1px solid rgba(243,239,228,0.2)',
          }}
        >
          {current.caption}
        </div>
      </div>

      {showFieldStrip && (
        <div style={{ height: 'calc(136 * var(--u))', minHeight: '72px' }}>
          <FieldCanvas density={34} shift={slideIdx * 0.9} />
        </div>
      )}
    </div>
  );
}

export function PosterAgendaSection() {
  const posterRef = useRef<HTMLElement | null>(null);
  const agendaRef = useRef<HTMLElement | null>(null);
  const eraRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [posterProgress, setPosterProgress] = useState(0);
  const [activeEra, setActiveEra] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (posterRef.current) {
        const rect = posterRef.current.getBoundingClientRect();
        const total = Math.max(rect.height - window.innerHeight, 1);
        setPosterProgress(Math.max(0, Math.min(1, -rect.top / total)));
      }

      if (agendaRef.current) {
        const mid = window.innerHeight * 0.55;
        let found = 0;
        eraRefs.current.forEach((el, idx) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          if (r.top <= mid) found = idx;
        });
        setActiveEra(found);
        setIsDark(found >= 2);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const eraBadge = AGENDA_ERAS[activeEra];

  return (
    <div className="stack-over">
      {/* SECTION 6: .HS-POSTER (Sticky 3D React Three Fiber Stack) */}
      <section
        ref={posterRef}
        className="hs hs-poster"
        aria-label="3D Retro Posters and Manuals Stack"
      >
        <div className="hs-poster__pin">
          <PaperStackCanvas progress={posterProgress} />
        </div>
      </section>

      {/* SECTION 7: .HS-AGENDA (3-Era Interactive Timeline) */}
      <section
        id="agenda"
        ref={agendaRef}
        className={`hs hs-agenda ${isDark ? 'is-dark' : ''}`}
        aria-label="2000-2010 Console Eras Agenda"
      >
        {/* Sticky Flanking Era Badges */}
        <div className="agenda__dates" aria-hidden="true">
          <div className="dc">
            <span>{eraBadge.dateTop}</span>
            <span>{eraBadge.dateBot}</span>
          </div>
          <div className="dc dc--right">
            <span>{eraBadge.dayCode}</span>
            <span>{eraBadge.yearsSpan}</span>
          </div>
        </div>

        <div className="agenda__inner">
          {AGENDA_ERAS.map((era, idx) => (
            <div
              key={era.id}
              ref={(el) => {
                eraRefs.current[idx] = el;
              }}
              className="agenda__day"
            >
              <div className="agenda__pills">
                <span className="agenda__pill agenda__pill--off">{era.pills[0]}</span>
                <span className="agenda__pill agenda__pill--on">{era.pills[1]}</span>
              </div>

              <div className="agenda__lines">
                {era.lines.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className={`agenda__line ${
                      line.accent ? 'agenda__line--accent' : ''
                    }`}
                  >
                    {line.text}
                  </div>
                ))}
              </div>

              {idx === 1 ? (
                <div className="agenda__pair">
                  <div className="agenda__venue">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '1px solid rgba(243,239,228,0.12)',
                        paddingBottom: '0.75rem',
                      }}
                    >
                      <span className="mono" style={{ fontSize: '0.72rem' }}>
                        {era.venueTitle}
                      </span>
                      <span
                        className="mono"
                        style={{ fontSize: '0.68rem', color: 'var(--accent)' }}
                      >
                        [ 2004—2006 ]
                      </span>
                    </div>

                    <div
                      style={{
                        position: 'relative',
                        height: '240px',
                        overflow: 'hidden',
                        margin: '0.85rem 0',
                      }}
                    >
                      <img
                        src="/images/arcade-akihabara.jpg"
                        alt="Akihabara CRT Arcade Venue"
                        className="film-photo"
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>

                    <div style={{ height: '42px' }}>
                      <div className="pillrun pillrun--sm" aria-hidden="true">
                        <div className="pillrun__track">
                          {Array.from({ length: 14 }).map((_, pIdx) => (
                            <span
                              key={pIdx}
                              className={`pillrun__pill ${
                                pIdx % 2 === 0
                                  ? 'pillrun__pill--a'
                                  : 'pillrun__pill--b'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rotating Circular Stamp */}
                  <svg
                    className="agenda__stamp-rot"
                    viewBox="0 0 140 140"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="stampCirclePath"
                        d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                      />
                    </defs>
                    <circle cx="70" cy="70" r="64" fill="#F3EFE4" stroke="#0B0D13" strokeWidth="3" />
                    <circle cx="70" cy="70" r="34" fill="#FF5500" />
                    <text
                      fill="#0B0D13"
                      fontSize="11.5"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                      letterSpacing="2.4"
                    >
                      <textPath href="#stampCirclePath">
                        RESPAWN • 2000—2010 • CRT •
                      </textPath>
                    </text>
                  </svg>

                  <AgendaCarousel era={era} showFieldStrip />
                </div>
              ) : (
                <AgendaCarousel era={era} showFieldStrip={idx === 0} />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
