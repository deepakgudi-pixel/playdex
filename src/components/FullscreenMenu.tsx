import { useCallback, useEffect, useRef, useState } from 'react';
import { RETRO_GAMES_50 } from '../data/retroGamesData';
import { ScrambleText } from './ScrambleText';

interface FullscreenMenuProps {
  open: boolean;
  onClose: () => void;
  onOpenActionModal: (mode: 'submit' | 'lan') => void;
}

export function FullscreenMenu({
  open,
  onClose,
  onOpenActionModal,
}: FullscreenMenuProps) {
  const [activeTiles, setActiveTiles] = useState<Record<number, boolean>>({});
  const timersRef = useRef<Record<number, number>>({});

  // Trailing hover wake across the 50 retro game tiles (matches chande-menu.js)
  const triggerTileWake = useCallback((idx: number) => {
    setActiveTiles((prev) => ({ ...prev, [idx]: true }));
    if (timersRef.current[idx]) {
      window.clearTimeout(timersRef.current[idx]);
    }
    timersRef.current[idx] = window.setTimeout(() => {
      setActiveTiles((prev) => ({ ...prev, [idx]: false }));
    }, 1050);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Split 50 games into:
  // Rows 1-3: 36 tiles (cols 1..12)
  // Row 4: 7 tiles (cols 6..12)
  // Row 5: 7 tiles (cols 6..12)
  const top36 = RETRO_GAMES_50.slice(0, 36);
  const row4Tiles = RETRO_GAMES_50.slice(36, 43);
  const row5Tiles = RETRO_GAMES_50.slice(43, 50);

  const renderTile = (game: (typeof RETRO_GAMES_50)[0], gridRow: number, gridCol: number) => {
    const isOn = !!activeTiles[game.id];
    return (
      <div
        key={game.id}
        className={`cmenu__cell cmenu__cell--tile ${isOn ? 'is-on' : ''}`}
        style={{ gridRow, gridColumn: gridCol }}
        onMouseEnter={() => triggerTileWake(game.id)}
      >
        <div className="cmenu__tile-wake" aria-hidden="true">
          <div className="cmenu__band cmenu__band--1" />
          <div className="cmenu__band cmenu__band--2" />
          <div className="cmenu__band cmenu__band--3" />
          <img
            className="cmenu__tile-img"
            src={game.image}
            alt=""
            loading="lazy"
            {...({ fetchpriority: 'low' } as Record<string, string>)}
          />
        </div>
        <div className="cmenu__tile-scrim" aria-hidden="true" />
        <span className="cmenu__tile-label">{game.title}</span>
      </div>
    );
  };

  return (
    <div
      id="cmenu-dialog"
      className={`cmenu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal={open}
      aria-label="Menu"
      aria-hidden={!open}
    >
      <div className="cmenu__grid">
        {/* Rows 1-3: 36 game tiles */}
        {top36.map((g, i) => {
          const row = Math.floor(i / 12) + 1;
          const col = (i % 12) + 1;
          return renderTile(g, row, col);
        })}

        {/* Row 4 Left (Cols 1-5): 03 SUBMIT A GAME */}
        <button
          type="button"
          className="cmenu__cell cmenu__big cmenu__big--partner"
          onClick={() => {
            onClose();
            onOpenActionModal('submit');
          }}
        >
          <span className="cmenu__big-num">03</span>
          <span className="cmenu__big-title">
            SUBMIT A<br />CLASSIC
          </span>
        </button>

        {/* Row 4 Right (Cols 6-12): 7 game tiles */}
        {row4Tiles.map((g, i) => renderTile(g, 4, 6 + i))}

        {/* Row 5 Left (Cols 1-5): 04 JOIN LAN PARTY */}
        <button
          type="button"
          className="cmenu__cell cmenu__big cmenu__big--register"
          onClick={() => {
            onClose();
            onOpenActionModal('lan');
          }}
        >
          <span className="cmenu__big-num">04</span>
          <span className="cmenu__big-title">
            JOIN THE NEXT<br />LAN NIGHT
          </span>
        </button>

        {/* Row 5 Right (Cols 6-12): 7 game tiles */}
        {row5Tiles.map((g, i) => renderTile(g, 5, 6 + i))}

        {/* Row 6: Social links + credit + 05 Contact */}
        <a
          className="cmenu__cell cmenu__social"
          style={{ gridColumn: 1 }}
          href="https://discord.com"
          target="_blank"
          rel="noreferrer"
        >
          <span className="cmenu__dots4">::</span>
          <span className="cmenu__social-name">
            <ScrambleText text="DISCORD" />
          </span>
        </a>
        <a
          className="cmenu__cell cmenu__social"
          style={{ gridColumn: 2 }}
          href="https://youtube.com"
          target="_blank"
          rel="noreferrer"
        >
          <span className="cmenu__dots4">::</span>
          <span className="cmenu__social-name">
            <ScrambleText text="YOUTUBE" />
          </span>
        </a>
        <a
          className="cmenu__cell cmenu__social"
          style={{ gridColumn: 3 }}
          href="https://twitch.tv"
          target="_blank"
          rel="noreferrer"
        >
          <span className="cmenu__dots4">::</span>
          <span className="cmenu__social-name">
            <ScrambleText text="TWITCH" />
          </span>
        </a>
        <a
          className="cmenu__cell cmenu__social"
          style={{ gridColumn: 4 }}
          href="https://store.steampowered.com"
          target="_blank"
          rel="noreferrer"
        >
          <span className="cmenu__dots4">::</span>
          <span className="cmenu__social-name">
            <ScrambleText text="STEAM" />
          </span>
        </a>

        <div className="cmenu__cell cmenu__credit">
          <span>BUILT WITH</span>
          <span>REACT THREE</span>
          <span>FIBER 3D</span>
        </div>

        <a
          className="cmenu__cell cmenu__social"
          style={{ gridColumn: 6 }}
          href="https://itch.io"
          target="_blank"
          rel="noreferrer"
        >
          <span className="cmenu__dots4">::</span>
          <span className="cmenu__social-name">
            <ScrambleText text="ITCH.IO" />
          </span>
        </a>

        {/* Empty cells 7-9 on Row 6 to preserve architectural grid */}
        <div className="cmenu__cell" style={{ gridRow: 6, gridColumn: 7 }} />
        <div className="cmenu__cell" style={{ gridRow: 6, gridColumn: 8 }} />
        <div className="cmenu__cell" style={{ gridRow: 6, gridColumn: 9 }} />

        {/* Row 6 Cols 10-12: 05 CONTACT */}
        <button
          type="button"
          className="cmenu__cell cmenu__big cmenu__big--contact"
          onClick={() => {
            onClose();
            onOpenActionModal('submit');
          }}
        >
          <span className="cmenu__big-num">05</span>
          <span className="cmenu__big-title">CONTACT</span>
        </button>
      </div>
    </div>
  );
}
