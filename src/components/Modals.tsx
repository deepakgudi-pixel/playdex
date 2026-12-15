import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { HERO_SETS } from '../data/retroGamesData';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

const RECAP_CHAPTERS = [
  { label: '01 · 2001 XBOX LAN', image: '/images/halo.jpg', year: '2001', note: 'SYSTEM LINK — 4 CRT RIGS IN ONE BASEMENT' },
  { label: '02 · 2004 PS2 GOLDEN HOUR', image: '/images/san-andreas.jpg', year: '2004', note: 'SUNSET CRUISING THROUGH LOS SANTOS' },
  { label: '03 · 2005 AKIHABARA ARCADE', image: '/images/arcade-akihabara.jpg', year: '2005', note: 'CANDY CABINETS AT 100 YEN PER PLAY' },
  { label: '04 · 2007 COUCH CO-OP', image: '/images/couch-coop.jpg', year: '2007', note: '4-PLAYER SPLIT SCREEN UNTIL 4AM' },
];

export function VideoModal({ open, onClose }: VideoModalProps) {
  const [chapIdx, setChapIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const id = window.setInterval(() => {
      setChapIdx((p) => (p + 1) % RECAP_CHAPTERS.length);
    }, 3600);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearInterval(id);
    };
  }, [open, onClose]);

  const current = RECAP_CHAPTERS[chapIdx];

  return (
    <div
      className={`vbox ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal={open}
      aria-label="Retro Gaming Trailer Recap"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="vbox__close"
        aria-label="Close recap modal"
        onClick={onClose}
      >
        <X size={24} strokeWidth={2.5} />
      </button>

      <div className="vbox__card">
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 9',
            background: '#050608',
            overflow: 'hidden',
          }}
        >
          <img
            src={current.image}
            alt={current.note}
            className="film-photo"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Subtle CRT scanline overlay */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 3px)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '1.5rem',
              bottom: '1.5rem',
              right: '1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                background: 'rgba(11,13,19,0.88)',
                padding: '0.85rem 1.15rem',
                borderLeft: '4px solid var(--accent)',
              }}
            >
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                RECAP TAPE · {current.year}
              </div>
              <div className="d48" style={{ fontSize: '2rem', marginTop: '0.2rem' }}>
                {current.note}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {RECAP_CHAPTERS.map((c, idx) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setChapIdx(idx)}
                  className="mono"
                  style={{
                    border: '1px solid rgba(243,239,228,0.25)',
                    background: idx === chapIdx ? 'var(--accent)' : 'rgba(11,13,19,0.85)',
                    color: idx === chapIdx ? 'var(--ink)' : 'var(--cream)',
                    padding: '0.45rem 0.7rem',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ActionModalProps {
  mode: 'submit' | 'lan' | null;
  onClose: () => void;
}

export function ActionModal({ mode, onClose }: ActionModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('PS2');
  const [handle, setHandle] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setTitle('');
    setHandle('');
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  const isOpen = mode !== null;

  return (
    <div
      className={`vbox ${isOpen ? 'is-open' : ''}`}
      role="dialog"
      aria-modal={isOpen}
      aria-label={mode === 'lan' ? 'Join LAN Night' : 'Submit Classic Game'}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="vbox__close"
        aria-label="Close modal"
        onClick={onClose}
      >
        <X size={24} strokeWidth={2.5} />
      </button>

      <div
        className="vbox__card"
        style={{ width: 'min(580px, 92vw)', padding: '2.25rem', background: 'var(--panel)' }}
      >
        <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>
          {mode === 'lan' ? '[ 04 · AKIHABARA SYSTEM LINK ]' : '[ 03 · ARCHIVE CONTRIBUTION ]'}
        </div>
        <h2 className="d48" style={{ margin: '0 0 1.25rem', fontSize: '2.6rem' }}>
          {mode === 'lan' ? 'RESERVE A CRT SEAT' : 'NOMINATE A 2000—2010 CLASSIC'}
        </h2>

        {submitted ? (
          <div style={{ padding: '1.25rem', border: '1px solid var(--accent)', background: 'var(--ink)' }}>
            <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 700 }}>
              MEMORY CARD SAVED!
            </div>
            <p className="b16" style={{ margin: '0.6rem 0 0', color: 'var(--cream)' }}>
              {mode === 'lan'
                ? `PLAYER "${handle || 'PLAYER ONE'}" LOCKED IN FOR ${platform} CO-OP NIGHT.`
                : `"${title || 'YOUR PICK'}" ON ${platform} HAS BEEN QUEUED FOR THE ARCHIVE.`}
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span className="mono" style={{ fontSize: '0.72rem' }}>
                {mode === 'lan' ? 'GAMERTAG / HANDLE' : 'GAME TITLE (2000—2010)'}
              </span>
              <input
                required
                value={mode === 'lan' ? handle : title}
                onChange={(e) =>
                  mode === 'lan' ? setHandle(e.target.value) : setTitle(e.target.value)
                }
                placeholder={mode === 'lan' ? 'e.g. Xx_MasterChief_04' : 'e.g. Jet Set Radio Future'}
                style={{
                  padding: '0.8rem 0.9rem',
                  background: 'var(--ink)',
                  color: 'var(--cream)',
                  border: '1px solid rgba(243,239,228,0.2)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span className="mono" style={{ fontSize: '0.72rem' }}>
                PLATFORM
              </span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                style={{
                  padding: '0.8rem 0.9rem',
                  background: 'var(--ink)',
                  color: 'var(--cream)',
                  border: '1px solid rgba(243,239,228,0.2)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                }}
              >
                {['PS2', 'XBOX', 'GAMECUBE', 'DREAMCAST', 'PC (2000-2010)', 'XBOX 360', 'PS3', 'PSP'].map(
                  (p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  )
                )}
              </select>
            </label>

            <button
              type="submit"
              className="pill-btn pill-btn--accent"
              style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}
            >
              <span>{mode === 'lan' ? 'LOCK IN SEAT' : 'SAVE TO MEMORY CARD'}</span>
            </button>
          </form>
        )}

        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '1.5rem', opacity: 0.65 }}>
          {HERO_SETS[0].map((g) => (
            <img
              key={g.id}
              src={g.image}
              alt=""
              style={{ width: '48px', height: '48px', objectFit: 'cover', border: '1px solid rgba(243,239,228,0.2)' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
