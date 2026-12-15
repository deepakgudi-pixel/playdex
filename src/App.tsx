import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { PreloaderHeader } from './components/PreloaderHeader';
import { FullscreenMenu } from './components/FullscreenMenu';
import { HeroIntroStory } from './components/HeroIntroStory';
import { LandSection } from './components/LandSection';
import { AboutSection } from './components/AboutSection';
import { PosterAgendaSection } from './components/PosterAgendaSection';
import { WallQuoteFooter } from './components/WallQuoteFooter';
import { ActionModal, VideoModal } from './components/Modals';

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [recapOpen, setRecapOpen] = useState(false);
  const [actionModal, setActionModal] = useState<'submit' | 'lan' | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling & global scroll progress
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: reduced ? 0.1 : 1.15,
      smoothWheel: !reduced,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      const docH = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.max(0, Math.min(1, window.scrollY / docH)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync html.menu-open class for header dots & eye animation
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen);
  }, [menuOpen]);

  const handleNavigateSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const barOffset = -60;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === 'hero' ? 0 : barOffset });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    // Preloader completed
  }, []);

  return (
    <>
      {/* SVG Film Grain Filter */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'fixed', pointerEvents: 'none' }}
      >
        <defs>
          <filter id="film-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="2"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.065 0"
              in="noise"
              result="coloredNoise"
            />
            <feComposite operator="in" in2="SourceGraphic" />
            <feBlend mode="overlay" in2="SourceGraphic" />
          </filter>
        </defs>
      </svg>

      <PreloaderHeader
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onNavigateSection={handleNavigateSection}
        scrollProgress={scrollProgress}
        onBootComplete={handleBootComplete}
      />

      <FullscreenMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenActionModal={(mode) => setActionModal(mode)}
      />

      <a
        href="#agenda"
        className="era-ribbon"
        onClick={(e) => {
          e.preventDefault();
          handleNavigateSection('agenda');
        }}
      >
        00—10 · RETRO ARCHIVE
      </a>

      <main className="page">
        <HeroIntroStory
          onOpenRecap={() => setRecapOpen(true)}
          onNavigateSection={handleNavigateSection}
        />
        <LandSection />
        <AboutSection onNavigateSection={handleNavigateSection} />
        <PosterAgendaSection />
        <WallQuoteFooter
          onOpenActionModal={(mode) => setActionModal(mode)}
          onNavigateSection={handleNavigateSection}
        />
      </main>

      <VideoModal open={recapOpen} onClose={() => setRecapOpen(false)} />
      <ActionModal mode={actionModal} onClose={() => setActionModal(null)} />
    </>
  );
}

export default App;
