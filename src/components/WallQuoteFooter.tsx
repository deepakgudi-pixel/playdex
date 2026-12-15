import { useEffect, useState } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { QUOTES, RETRO_GAMES_50, WALL_PIECES } from '../data/retroGamesData';
import { FieldCanvas } from './three/FieldCanvas';
import { BrandLogo } from './BrandLogo';
import { ScrambleText } from './ScrambleText';

interface WallQuoteFooterProps {
  onOpenActionModal: (mode: 'submit' | 'lan') => void;
  onNavigateSection: (id: string) => void;
}

export function WallQuoteFooter({
  onOpenActionModal,
  onNavigateSection,
}: WallQuoteFooterProps) {
  // Draggable offsets for scatter wall pieces
  const [offsets, setOffsets] = useState<Record<number, { dx: number; dy: number }>>({});
  const [dragTarget, setDragTarget] = useState<{
    id: number;
    startX: number;
    startY: number;
    origDx: number;
    origDy: number;
  } | null>(null);

  // Quote Carousel
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [quoteProg, setQuoteProg] = useState(0);

  // Footer Roster Hover Preview
  const [hoveredGame, setHoveredGame] = useState(RETRO_GAMES_50[0]);

  useEffect(() => {
    const start = performance.now();
    const dur = 6500;
    let raf = 0;

    const tick = (now: number) => {
      setQuoteProg(((now - start) % dur) / dur);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timer = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, dur);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!dragTarget) return;
    const onMove = (e: PointerEvent) => {
      const dx = dragTarget.origDx + (e.clientX - dragTarget.startX);
      const dy = dragTarget.origDy + (e.clientY - dragTarget.startY);
      setOffsets((prev) => ({ ...prev, [dragTarget.id]: { dx, dy } }));
    };
    const onUp = () => setDragTarget(null);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragTarget]);

  const currentQuote = QUOTES[quoteIdx];
  const group1 = RETRO_GAMES_50.slice(0, 17);
  const group2 = RETRO_GAMES_50.slice(17, 34);
  const group3 = RETRO_GAMES_50.slice(34, 50);

  return (
    <>
      {/* SECTION 8: .HS-WALL */}
      <section id="wall" className="hs hs-wall" aria-label="Interactive Retro Memory Wall">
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

        <div className="hs-wall__board">
          <div
            style={{
              position: 'absolute',
              right: '1.5rem',
              top: '1.25rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'rgba(243,239,228,0.55)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            [ DRAG SNAPSHOTS TO ARRANGE ]
          </div>

          {WALL_PIECES.map((piece) => {
            const off = offsets[piece.id] ?? { dx: 0, dy: 0 };
            return (
              <div
                key={piece.id}
                className="wall-piece"
                style={
                  {
                    '--x': piece.x,
                    '--y': piece.y,
                    '--w': piece.w,
                    '--r': piece.r,
                    zIndex: dragTarget?.id === piece.id ? 30 : piece.id + 1,
                    transform: `translate(${off.dx}px, ${off.dy}px) rotate(${piece.r}deg)`,
                  } as React.CSSProperties
                }
                onPointerDown={(e) => {
                  e.preventDefault();
                  setDragTarget({
                    id: piece.id,
                    startX: e.clientX,
                    startY: e.clientY,
                    origDx: off.dx,
                    origDy: off.dy,
                  });
                }}
              >
                <div className="stamp-card" style={{ padding: '8px' }}>
                  <img
                    src={piece.image}
                    alt={piece.label}
                    className="wall-piece__img film-photo"
                    draggable={false}
                    loading="lazy"
                  />
                </div>
                <div
                  className={`wall-piece__tag wall-piece__tag--${
                    piece.badgeColor ?? 'accent'
                  }`}
                >
                  {piece.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="hs-wall__bottom">
          <FieldCanvas density={34} shift={4.2} />
          <div className="pillrun" aria-hidden="true">
            <div className="pillrun__track">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className={`pillrun__pill ${
                    i % 2 === 0 ? 'pillrun__pill--a' : 'pillrun__pill--b'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: .HS-QUOTE */}
      <section className="hs hs-quote" aria-label="Player & Archivist Quotes">
        <div className="hs-quote__left">
          <img
            src={currentQuote.stripBg}
            alt=""
            className="hs-quote__strip"
            loading="lazy"
          />
          <figure className="hs-quote__card">
            <img
              src={currentQuote.portrait}
              alt={currentQuote.author}
              className="film-photo"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="hs-quote__right">
          <blockquote key={currentQuote.id} className="hs-quote__text">
            {currentQuote.text}
          </blockquote>

          <div className="hs-quote__by">
            <svg
              key={`sig-${currentQuote.id}`}
              className="hs-quote__sign"
              viewBox="0 0 220 56"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={currentQuote.sigPath}
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            <div className="hs-quote__author-row">
              <div className="hs-quote__bar" aria-hidden="true">
                <div
                  className="hs-quote__bar-fill"
                  style={{ height: `${Math.round(quoteProg * 100)}%` }}
                />
              </div>
              <div>
                <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--cream)' }}>
                  [ {currentQuote.author} ]
                </div>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                  {currentQuote.role}
                </div>
              </div>
            </div>
          </div>

          <div className="hs-quote__navs">
            <button
              type="button"
              className="hs-quote__nav"
              aria-label="Previous quote"
              onClick={() =>
                setQuoteIdx((prev) => (prev - 1 + QUOTES.length) % QUOTES.length)
              }
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="hs-quote__nav"
              aria-label="Next quote"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % QUOTES.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Stepped 8-band Divider */}
      <div className="hs strata-divider" aria-hidden="true">
        <span style={{ background: '#FAF7EE' }} />
        <span style={{ background: '#E4DDD0' }} />
        <span style={{ background: '#B4AF9E' }} />
        <span style={{ background: '#626B82' }} />
        <span style={{ background: '#23335A' }} />
        <span style={{ background: '#161B26' }} />
        <span style={{ background: '#0B0D13' }} />
        <span style={{ background: '#040507' }} />
      </div>

      {/* SECTION 10: .HS-FOOT */}
      <footer className="hs hs-foot">
        {/* Top Left: 50 Retro Titles Roster with Hover Portrait Box */}
        <div className="hs-foot__col">
          <div className="hs-foot__names">
            {[group1, group2, group3].map((grp, gIdx) => (
              <div key={gIdx}>
                {grp.map((game, i) => (
                  <span key={game.id}>
                    <span
                      className="nm"
                      onMouseEnter={() => setHoveredGame(game)}
                      onFocus={() => setHoveredGame(game)}
                      tabIndex={0}
                    >
                      {game.title}
                    </span>
                    {i < grp.length - 1 ? ' / ' : ''}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="hs-foot__face">
            <img
              src={hoveredGame.image}
              alt={`${hoveredGame.title} (${hoveredGame.year})`}
              className="film-photo"
              loading="lazy"
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(4,5,7,0.86)',
                color: '#F3EFE4',
                padding: '0.4rem 0.55rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>{hoveredGame.title}</span>
              <span style={{ color: 'var(--accent)' }}>{hoveredGame.year}</span>
            </div>
          </div>
        </div>

        {/* Top Right: Giant White Brand Logo */}
        <div className="hs-foot__logo-area">
          <div className="hs-foot__logo">
            <BrandLogo />
          </div>
        </div>

        {/* Bottom Left: R3F Pixel Mosaic Field */}
        <div className="hs-foot__field">
          <FieldCanvas density={26} shift={5.0} />
        </div>

        {/* Bottom Right: Dual CTAs + Site Index + Credits */}
        <div className="hs-foot__panel">
          <div className="hs-foot__ctas">
            <button
              type="button"
              className="hs-foot__cta"
              onClick={() => onOpenActionModal('submit')}
            >
              <span className="hs-foot__cta-sq" aria-hidden="true">
                ::
              </span>
              <span className="hs-foot__cta-txt">
                <ScrambleText text="SUBMIT A CLASSIC" />
              </span>
            </button>

            <button
              type="button"
              className="hs-foot__cta"
              onClick={() => onOpenActionModal('lan')}
            >
              <span className="hs-foot__cta-sq" aria-hidden="true">
                ::
              </span>
              <span className="hs-foot__cta-txt">
                <ScrambleText text="JOIN THE NEXT LAN" />
              </span>
            </button>
          </div>

          <div className="hs-foot__links-grid">
            <div className="hs-foot__links-col">
              <span style={{ color: 'var(--muted)' }}>[ SOCIAL ]</span>
              <a href="https://discord.com" target="_blank" rel="noreferrer">
                <ScrambleText text="DISCORD" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <ScrambleText text="YOUTUBE" />
              </a>
              <a href="https://twitch.tv" target="_blank" rel="noreferrer">
                <ScrambleText text="TWITCH" />
              </a>
              <a href="https://store.steampowered.com" target="_blank" rel="noreferrer">
                <ScrambleText text="STEAM" />
              </a>
            </div>

            <div className="hs-foot__links-col">
              <span style={{ color: 'var(--muted)' }}>[ PLATFORM ARCHIVE ]</span>
              <span>PS2 · XBOX · GAMECUBE</span>
              <span>DREAMCAST · PSP · GBA</span>
              <span>XBOX 360 · PS3 · WII</span>
              <span>PC 2000—2010</span>
            </div>

            <div className="hs-foot__links-col">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}>
                <span style={{ color: 'var(--muted)' }}>[ SITE INDEX ]</span>
                <button
                  type="button"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--accent)', whiteSpace: 'nowrap' }}
                  onClick={() => onNavigateSection('hero')}
                >
                  <span>[ BACK TO TOP ]</span>
                  <ArrowUp size={13} />
                </button>
              </div>
              <button type="button" onClick={() => onNavigateSection('hero')}>
                HOME
              </button>
              <button type="button" onClick={() => onNavigateSection('wall')}>
                ARCHIVE
              </button>
              <button type="button" onClick={() => onNavigateSection('about')}>
                LORE
              </button>
              <button type="button" onClick={() => onOpenActionModal('submit')}>
                CONTACT
              </button>
            </div>
          </div>

          <div className="hs-foot__end">
            <span>[ RESPAWN 2000—2010. ALL RIGHTS RESERVED ]</span>
            <span>[ POWERED BY REACT THREE FIBER &amp; LENIS ]</span>
          </div>
        </div>
      </footer>
    </>
  );
}
