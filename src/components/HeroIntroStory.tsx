import { useEffect, useRef, useState } from 'react';
import { HERO_SETS } from '../data/retroGamesData';
import { FieldCanvas } from './three/FieldCanvas';
import { BrandLogo } from './BrandLogo';
import { AnimatedEye } from './AnimatedEye';
import { ScrambleText } from './ScrambleText';

interface HeroIntroStoryProps {
  onOpenRecap: () => void;
  onNavigateSection: (id: string) => void;
}

export function HeroIntroStory({
  onOpenRecap,
  onNavigateSection,
}: HeroIntroStoryProps) {
  const [setIdx, setSetIdx] = useState(0);
  const [heroProgress, setHeroProgress] = useState(0);
  const [wiping, setWiping] = useState(false);

  const storyRef = useRef<HTMLElement | null>(null);
  const [storyProgress, setStoryProgress] = useState(0);

  // Timed 4.4s Hero Card Slideshow with stepped wipe
  useEffect(() => {
    const start = performance.now();
    const duration = 4400;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      const pct = elapsed / duration;
      setHeroProgress(pct);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const interval = window.setInterval(() => {
      setWiping(true);
      window.setTimeout(() => {
        setSetIdx((prev) => (prev + 1) % HERO_SETS.length);
      }, 310);
      window.setTimeout(() => {
        setWiping(false);
      }, 740);
    }, duration);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, []);

  // Scroll-scrubbed .hs-story photo zoom & stepped L-block wipe
  useEffect(() => {
    const onScroll = () => {
      if (!storyRef.current) return;
      const rect = storyRef.current.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const raw = -rect.top / total;
      setStoryProgress(Math.max(0, Math.min(1, raw)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cards = HERO_SETS[setIdx];

  // Story animations
  const photoScale = 1 + storyProgress * 0.16;
  const step1Y = Math.max(0, 100 - storyProgress * 185);
  const step2Y = Math.max(0, 100 - Math.max(0, storyProgress - 0.12) * 185);
  const step3Y = Math.max(0, 100 - Math.max(0, storyProgress - 0.24) * 185);

  return (
    <div className="travel">
      {/* Sticky Left Rail across Hero + Intro + Story */}
      <div className="travel__col">
        <div className="travel__intro">
          <div className="travel__meta">
            <div>2000—2010 ERA</div>
            <div>CRT LOUNGE — AKIHABARA, JP</div>
          </div>
          <p className="travel__desc">
            A RETRO GAMING ARCHIVE
            <br />
            FOR 6TH &amp; 7TH GEN LEGENDS.
            <br />
            IN PURE 480P GLORY.
          </p>
          <button
            type="button"
            className="hero__recap"
            aria-label="Watch full retro gaming trailer recap"
            onClick={onOpenRecap}
          >
            <img
              src="/images/crt-bedroom.jpg"
              alt="CRT Television playing early 2000s racing game"
              className="film-photo"
            />
            <span className="hero__recap-tag">TRAILER RECAP</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: HERO */}
      <section
        id="hero"
        className="hs hero"
        aria-label="Respawn 2000-2010 Retro Gaming Archive"
      >
        <div className="hero__stage">
          {/* Left Half: 4 Staggered Portrait Columns + R3F Pixel Mosaic Field */}
          <div className="hero__left">
            <div className="hero__field-wrap">
              <FieldCanvas density={22} shift={0.4} />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 4,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                }}
              >
                {cards.slice(0, 3).map((card, i) => (
                  <figure key={card.id} className={`hero-card hero-card--${i + 1}`}>
                    <div className="hero-card__media">
                      <img
                        src={card.image}
                        alt={`${card.title} (${card.year})`}
                        className="film-photo"
                        {...(i === 0
                          ? ({ fetchpriority: 'high' } as Record<string, string>)
                          : {})}
                      />
                      <div className={`hero-card__wipe ${wiping ? 'is-wiping' : ''}`}>
                        <span className="hero-card__wipe-band--1" />
                        <span className="hero-card__wipe-band--2" />
                        <span className="hero-card__wipe-band--3" />
                      </div>
                    </div>
                    <figcaption className="hero-card__cap">
                      <span>{card.num}</span>
                      <span>{card.title}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="hero__progress-row" aria-hidden="true">
                <div className="hero__progress-track">
                  <div
                    className="hero__progress-bar"
                    style={{ width: `${Math.round(heroProgress * 100)}%` }}
                  />
                </div>
                <div className="hero__progress-track" />
              </div>
            </div>

            <div className="hero__bottom-left" />
            <div className="hero__bottom-mid">
              <div className="hero__scroll-indicator">
                <span>SCROLL MORE</span>
                <span className="hero__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>
          </div>

          {/* Right Half: Light Panel + Brand + H1 + 4th Card + Bottom R3F Field */}
          <div className="hero__right">
            <div className="hero__panel">
              <div className="hero__mark">
                <BrandLogo />
              </div>

              <div className="hero__headline-row">
                <h1 className="hero__title">
                  RESPAWN
                  <br />
                  ARCADE
                  <br />
                  00—10
                </h1>
                <span className="hero__year">(©00)</span>
              </div>
            </div>

            <div className="hero__right-bottom">
              <figure className="hero-card hero-card--4">
                <div className="hero-card__media">
                  <img
                    src={cards[3].image}
                    alt={`${cards[3].title} (${cards[3].year})`}
                    className="film-photo"
                  />
                  <div className={`hero-card__wipe ${wiping ? 'is-wiping' : ''}`}>
                    <span className="hero-card__wipe-band--1" />
                    <span className="hero-card__wipe-band--2" />
                    <span className="hero-card__wipe-band--3" />
                  </div>
                </div>
                <figcaption className="hero-card__cap">
                  <span>{cards[3].num}</span>
                  <span>{cards[3].title}</span>
                </figcaption>
              </figure>
              <FieldCanvas flipY density={26} shift={1.8} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: .HS-INTRO */}
      <section className="hs hs-intro" aria-label="An archive for all players">
        <p className="d106 hs-intro__statement">
          AN ARCHIVE FOR
          <br />
          ALL PLAYERS
          <br />
          TO REPLAY.
          <span className="chip chip--gold" aria-hidden="true">
            <svg viewBox="0 0 120 24" style={{ width: '80%', height: '65%' }}>
              <path
                d="M2 12 Q 20 2, 38 12 T 74 12 T 118 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <br />
          <span className="chip chip--accent" aria-hidden="true">
            <svg viewBox="0 0 100 28" style={{ width: '78%', height: '65%' }}>
              <path
                d="M8 14 Q 50 28, 92 14 Q 50 2, 8 14 Z"
                fill="#F3EFE4"
              />
            </svg>
          </span>
          BOOT UP &amp; PLAY
        </p>

        <p className="d106 hs-intro__right">
          PRESS
          <span className="chip chip--mid" aria-hidden="true">
            <AnimatedEye lidColor="#F3EFE4" irisColor="#0B0D13" />
          </span>
          <br />
          (START)
        </p>
      </section>

      {/* SECTION 3: .HS-STORY */}
      <section ref={storyRef} className="hs hs-story" aria-label="The golden decade story">
        <div className="hs-story__visual">
          <div className="hs-story__sticky">
            <img
              src="/images/arcade-akihabara.jpg"
              alt="2005 Tokyo Akihabara retro arcade corridor with glowing CRT cabinets"
              className="hs-story__photo film-photo"
              style={{ transform: `scale(${photoScale.toFixed(3)})` }}
            />
            <div
              className="hs-story__step hs-story__step--1"
              style={{ transform: `translateY(${step1Y.toFixed(1)}%)` }}
            />
            <div
              className="hs-story__step hs-story__step--2"
              style={{ transform: `translateY(${step2Y.toFixed(1)}%)` }}
            />
            <div
              className="hs-story__step hs-story__step--3"
              style={{ transform: `translateY(${step3Y.toFixed(1)}%)` }}
            />
          </div>

          <div className="hs-story__stripes" aria-hidden="true">
            <span style={{ background: '#0B0D13' }} />
            <span style={{ background: '#161B26' }} />
            <span style={{ background: '#23335A' }} />
            <span style={{ background: '#848996' }} />
            <span style={{ background: '#E4DDD0' }} />
            <span style={{ background: '#F3EFE4' }} />
          </div>
        </div>

        <div className="hs-story__articles">
          <article className="hs-story__art">
            <h2 className="d48 hs-story__num">10 YEARS</h2>
            <span className="hs-story__kicker">[ 2000—2010 GOLDEN ERA ]</span>
            <p className="hs-story__body">
              BORN IN THE ERA OF CHUNKY SONY TRINITRONS, 8MB MEMORY CARDS, AND
              MIDNIGHT STORE LAUNCHES. WE PRESERVE THE RAW SPIRIT OF SIXTH- AND
              SEVENTH-GEN CONSOLES—WHERE COMPLETE WORLDS FIT ON ONE DISC AND
              COUCH CO-OP RULED EVERY FRIDAY NIGHT.
            </p>
            <button
              type="button"
              className="hs-story__link"
              onClick={() => onNavigateSection('wall')}
            >
              <ScrambleText text="[ EXPLORE THE ARCHIVE ]" />
            </button>
          </article>

          <article className="hs-story__art">
            <h2 className="d48 hs-story__num">RESPAWN.</h2>
            <span className="hs-story__kicker">[ SAVEPOINT BY 128-BIT ]</span>
            <p className="hs-story__body">
              RESPAWN IS OUR ANNUAL RETRO CELEBRATION—BRINGING CRT RIGS, LAN
              TOURNAMENTS, AND PRESERVED HARDWARE TOGETHER. WE NEVER FOLLOW
              LIVE-SERVICE TRENDS; WE CELEBRATE BOLD ART DIRECTION AND PURE GAMEPLAY.
            </p>
            <button
              type="button"
              className="hs-story__link"
              onClick={() => onNavigateSection('agenda')}
            >
              <ScrambleText text="[ SEASON 01: GEN—6 ]" />
            </button>
          </article>
        </div>

        {/* Bottom Divider: R3F Pixel Field (left) + Pillrun Marquee (right) */}
        <div className="hs-story__divider">
          <FieldCanvas density={28} shift={2.4} />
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
    </div>
  );
}
