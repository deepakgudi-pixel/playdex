import { useEffect, useRef, useState } from 'react';

export function LandSection() {
  const secRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0);
  const [bgProgress, setBgProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!secRef.current) return;
      const rect = secRef.current.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const p = Math.max(0, Math.min(1, -rect.top / total));
      setBgProgress(p);
      if (p > 0.62) setStep(3);
      else if (p > 0.34) setStep(2);
      else if (p > 0.1) setStep(1);
      else setStep(0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scale = 1.15 - bgProgress * 0.12;
  const insetY = Math.max(0, (1 - bgProgress * 2.2) * 32);

  return (
    <section
      ref={secRef}
      className="hs hs-land"
      aria-label="LAN Party & Retro Hardware Highlights"
    >
      <div className="hs-land__pin">
        <img
          src="/images/lan-party.jpg"
          alt="2006 basement LAN party with friends and CRT monitors"
          className="hs-land__bg film-photo"
          loading="lazy"
          style={{
            transform: `scale(${scale.toFixed(3)})`,
            clipPath: `inset(${insetY.toFixed(1)}px ${Math.round(insetY * 0.7)}px)`,
          }}
        />
        <div className="hs-land__scrim" />

        <div className="hs-land__stage">
          {/* Piece 1: Midnight Launch Receipt */}
          <div className={`hs-land__piece hs-land__receipt ${step >= 1 ? 'is-in' : ''}`}>
            <span
              className="sticker-tag"
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.8rem)',
                transform: 'rotate(-2deg)',
                marginBottom: '-10px',
                marginLeft: '14%',
                position: 'relative',
                zIndex: 2,
              }}
            >
              03 GENS
            </span>
            <div className="stamp-card" style={{ padding: '20px 24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  borderBottom: '1px dashed rgba(11,13,19,0.25)',
                  paddingBottom: '8px',
                  marginBottom: '12px',
                }}
              >
                <span>RESPAWN ARCHIVE · TICKET #2004</span>
                <span>AKIHABARA · TOKYO</span>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(7, 1fr)',
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  gap: '4px',
                  padding: '8px 0 14px',
                  borderBottom: '1px dashed rgba(11,13,19,0.25)',
                }}
              >
                {['00', '01', '02', '04', '07', '09', '10'].map((yr, idx) => (
                  <span
                    key={yr}
                    style={{
                      padding: '4px',
                      border: idx >= 2 && idx <= 4 ? '2px solid #FF5500' : 'none',
                      borderRadius: '99px',
                      fontWeight: idx >= 2 && idx <= 4 ? 700 : 500,
                    }}
                  >
                    ’{yr}
                  </span>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '12px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: 'clamp(1.6rem, 2.5vw, 2.3rem)',
                      lineHeight: 0.85,
                      color: '#23335A',
                    }}
                  >
                    COUCH CO-OP
                    <br />
                    SYSTEM LINK
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.62rem',
                      marginTop: '8px',
                      opacity: 0.75,
                    }}
                  >
                    COST: 1X MEMORY CARD · NO DLC REQUIRED
                  </div>
                </div>
                <div
                  style={{
                    border: '2px solid #FF5500',
                    color: '#FF5500',
                    borderRadius: '99px',
                    padding: '6px 14px',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.2rem',
                    transform: 'rotate(-8deg)',
                  }}
                >
                  (SAVE)
                </div>
              </div>
            </div>
          </div>

          {/* Piece 2: Retro Stamp */}
          <div className={`hs-land__piece hs-land__stamp ${step >= 2 ? 'is-in' : ''}`}>
            <div className="stamp-card" style={{ padding: '14px', textAlign: 'center' }}>
              <img
                src="/images/halo.jpg"
                alt="2001 Halo Era Spartan Artwork"
                className="film-photo"
                loading="lazy"
                style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }}
              />
            </div>
            <div
              className="sticker-tag"
              style={{
                fontSize: '0.88rem',
                marginTop: '-12px',
                marginLeft: '12%',
                position: 'relative',
                zIndex: 2,
              }}
            >
              50 TITLES PRESERVED
            </div>
          </div>

          {/* Piece 3: Polaroids Cluster */}
          <div className={`hs-land__piece hs-land__polaroids ${step >= 3 ? 'is-in' : ''}`}>
            <div style={{ position: 'relative' }}>
              <span
                className="sticker-tag"
                style={{
                  fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                  transform: 'rotate(-4deg)',
                  position: 'relative',
                  zIndex: 4,
                  marginBottom: '-14px',
                  display: 'inline-block',
                }}
              >
                PURE 480P (CRT)
              </span>
              <div className="stamp-card" style={{ width: '78%' }}>
                <img
                  src="/images/couch-coop.jpg"
                  alt="4-player split-screen living room session"
                  className="film-photo"
                  loading="lazy"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
              </div>

              <div
                className="stamp-card"
                style={{
                  width: '62%',
                  marginLeft: 'auto',
                  marginTop: '-14%',
                  transform: 'rotate(3deg)',
                  position: 'relative',
                  zIndex: 3,
                }}
              >
                <img
                  src="/images/san-andreas.jpg"
                  alt="2004 open world sunset scene"
                  className="film-photo"
                  loading="lazy"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
              </div>
              <span
                className="sticker-tag"
                style={{
                  fontSize: 'clamp(1.1rem, 1.9vw, 1.7rem)',
                  position: 'relative',
                  zIndex: 5,
                  marginTop: '-14px',
                  marginLeft: '44%',
                  display: 'inline-block',
                }}
              >
                SHARE THE CONTROLLER
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
