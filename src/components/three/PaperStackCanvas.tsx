import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface PosterSpec {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  tag: string;
  bg: string;
  ink: string;
  accent: string;
  w: number;
  h: number;
  targetPos: [number, number, number];
  startPos: [number, number, number];
  targetRot: number;
  startRot: number;
  enterAt: [number, number];
  stampStyle?: boolean;
}

const POSTERS: PosterSpec[] = [
  {
    id: 'invite',
    image: '/images/colossus.jpg',
    title: 'RESPAWN 00—10',
    subtitle: 'DEAR PLAYER ONE / PRESS START EDITION',
    tag: 'GEN—6',
    bg: '#F3EFE4',
    ink: '#0B0D13',
    accent: '#FF5500',
    w: 2.55,
    h: 3.45,
    startPos: [-4.6, -4.5, 0.1],
    targetPos: [-2.25, 0.15, 0.1],
    startRot: -0.28,
    targetRot: -0.05,
    enterAt: [0.02, 0.22],
  },
  {
    id: 'party',
    image: '/images/crt-bedroom.jpg',
    title: 'MIDNIGHT LAN',
    subtitle: 'OCT 21 · AKIHABARA CRT BASEMENT',
    tag: '480P',
    bg: '#23335A',
    ink: '#F3EFE4',
    accent: '#FFB800',
    w: 2.45,
    h: 3.15,
    startPos: [0.2, -5.2, 0.3],
    targetPos: [-0.85, -0.35, 0.32],
    startRot: 0.24,
    targetRot: 0.04,
    enterAt: [0.14, 0.36],
  },
  {
    id: 'talk',
    image: '/images/halflife.jpg',
    title: '21H — FRIDAY',
    subtitle: '28 OCT, 2004 · SOURCE ENGINE TALK',
    tag: 'CITY 17',
    bg: '#E8E2D4',
    ink: '#0B0D13',
    accent: '#FF5500',
    w: 2.6,
    h: 3.55,
    startPos: [1.8, -5.4, 0.55],
    targetPos: [0.25, 0.22, 0.56],
    startRot: -0.18,
    targetRot: 0.06,
    enterAt: [0.26, 0.48],
  },
  {
    id: 'goat',
    image: '/images/halo.jpg',
    title: 'SYSTEM LINK',
    subtitle: '16 PLAYERS · 4 XBOXES · 1 ROOM',
    tag: 'CO-OP',
    bg: '#FAF7EE',
    ink: '#0B0D13',
    accent: '#FF5500',
    w: 2.3,
    h: 1.75,
    startPos: [5.0, 2.8, 0.78],
    targetPos: [2.7, 1.15, 0.78],
    startRot: 0.32,
    targetRot: 0.05,
    enterAt: [0.38, 0.58],
    stampStyle: true,
  },
  {
    id: 'jury',
    image: '/images/bioshock.jpg',
    title: 'JURY PICK: 2007',
    subtitle: 'ORANGE BOX & RAPTURE ARCHIVE',
    tag: 'GOTY',
    bg: '#F3EFE4',
    ink: '#0B0D13',
    accent: '#FFB800',
    w: 2.35,
    h: 2.35,
    startPos: [2.5, -5.0, 0.98],
    targetPos: [1.35, -1.05, 0.98],
    startRot: 0.22,
    targetRot: -0.07,
    enterAt: [0.48, 0.68],
    stampStyle: true,
  },
  {
    id: 'polaroid-left',
    image: '/images/san-andreas.jpg',
    title: 'GROVE ST. 2004',
    subtitle: 'PS2 GREATEST HITS ARCHIVE',
    tag: '8MB',
    bg: '#FAF7EE',
    ink: '#0B0D13',
    accent: '#FF5500',
    w: 2.15,
    h: 1.7,
    startPos: [-5.2, -3.6, 1.15],
    targetPos: [-2.75, -1.25, 1.16],
    startRot: -0.35,
    targetRot: -0.09,
    enterAt: [0.56, 0.74],
    stampStyle: true,
  },
  {
    id: 'manual',
    image: '/images/arcade-akihabara.jpg',
    title: 'MEMORY CARD 01',
    subtitle: 'SAVEPOINT · NO DAY-ONE PATCHES',
    tag: '100 YEN',
    bg: '#161B26',
    ink: '#F3EFE4',
    accent: '#FF5500',
    w: 2.05,
    h: 2.95,
    startPos: [5.4, -3.2, 1.32],
    targetPos: [2.9, -0.55, 1.34],
    startRot: -0.25,
    targetRot: 0.08,
    enterAt: [0.64, 0.82],
  },
];

function createPosterTexture(spec: PosterSpec): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = Math.round(768 * (spec.h / spec.w));
  const ctx = canvas.getContext('2d')!;
  const W = canvas.width;
  const H = canvas.height;

  const drawPoster = (img?: HTMLImageElement) => {
    ctx.fillStyle = spec.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle paper border or stamp notches
    if (spec.stampStyle) {
      ctx.fillStyle = '#0B0D13';
      const step = 28;
      for (let x = 0; x < W; x += step) {
        ctx.beginPath();
        ctx.arc(x + step / 2, 0, 7, 0, Math.PI * 2);
        ctx.arc(x + step / 2, H, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Header band
    ctx.fillStyle = spec.accent;
    ctx.fillRect(28, 28, 124, 38);
    ctx.fillStyle = '#0B0D13';
    ctx.font = 'bold 22px "JetBrains Mono", monospace';
    ctx.fillText(spec.tag, 40, 54);

    // Embedded Game Photo
    const imgTop = 86;
    const imgH = Math.round(H * 0.56);
    ctx.fillStyle = '#0B0D13';
    ctx.fillRect(28, imgTop, W - 56, imgH);
    if (img && img.complete && img.naturalWidth > 0) {
      const targetW = W - 64;
      const targetH = imgH - 8;
      const scale = Math.max(targetW / img.width, targetH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.save();
      ctx.beginPath();
      ctx.rect(32, imgTop + 4, targetW, targetH);
      ctx.clip();
      ctx.drawImage(img, 32 + (targetW - dw) / 2, imgTop + 4 + (targetH - dh) / 2, dw, dh);
      ctx.restore();
    }

    // Big condensed poster typography
    ctx.fillStyle = spec.ink;
    ctx.font = '800 66px "Barlow Condensed", sans-serif';
    ctx.fillText(spec.title, 28, imgTop + imgH + 74);

    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.globalAlpha = 0.78;
    ctx.fillText(spec.subtitle, 28, imgTop + imgH + 112);
    ctx.globalAlpha = 1;

    // Barcode / Signature accent lines at bottom
    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(28, H - 48);
    ctx.bezierCurveTo(140, H - 82, 220, H - 18, 360, H - 52);
    ctx.stroke();

    ctx.strokeStyle = spec.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, W - 24, H - 24);
  };

  drawPoster();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawPoster(img);
    texture.needsUpdate = true;
  };
  img.src = spec.image;

  return texture;
}

function PosterCardMesh({
  spec,
  progressRef,
  mouseRef,
}: {
  spec: PosterSpec;
  progressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const texture = useMemo(() => createPosterTexture(spec), [spec]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame(() => {
    if (!meshRef.current) return;
    const p = progressRef.current;
    const [a, b] = spec.enterAt;
    const raw = THREE.MathUtils.clamp((p - a) / Math.max(b - a, 0.01), 0, 1);
    // Smooth cubic ease out
    const ease = 1 - Math.pow(1 - raw, 3);

    const px = THREE.MathUtils.lerp(spec.startPos[0], spec.targetPos[0], ease) + mouseRef.current.x * 0.14 * (spec.targetPos[2] + 0.5);
    const py = THREE.MathUtils.lerp(spec.startPos[1], spec.targetPos[1], ease) + mouseRef.current.y * 0.1 * (spec.targetPos[2] + 0.5);
    const pz = spec.targetPos[2] + (1 - ease) * 1.4;

    meshRef.current.position.set(px, py, pz);
    meshRef.current.rotation.z = THREE.MathUtils.lerp(spec.startRot, spec.targetRot, ease) + mouseRef.current.x * 0.025;
    meshRef.current.rotation.y = mouseRef.current.x * 0.06;
    meshRef.current.rotation.x = -mouseRef.current.y * 0.04;
    meshRef.current.visible = raw > 0.005;
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <planeGeometry args={[spec.w, spec.h]} />
      <meshStandardMaterial map={texture} roughness={0.62} metalness={0.04} />
    </mesh>
  );
}

function OutroRings({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const { viewport } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    const p = progressRef.current;
    const raw = THREE.MathUtils.clamp((p - 0.84) / 0.16, 0, 1);
    const s = raw * Math.max(viewport.width, viewport.height) * 1.65;
    groupRef.current.visible = raw > 0.005;
    groupRef.current.scale.set(s, s, 1);
  });

  return (
    <group ref={groupRef} position={[0, 0, 2.2]}>
      <mesh position={[0, 0, 0]}>
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial color="#FFB800" />
      </mesh>
      <mesh position={[0, 0, 0.01]} scale={0.78}>
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial color="#FF5500" />
      </mesh>
      <mesh position={[0, 0, 0.02]} scale={0.56}>
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial color="#23335A" />
      </mesh>
      <mesh position={[0, 0, 0.03]} scale={0.36}>
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial color="#FAF7EE" />
      </mesh>
    </group>
  );
}

export function PaperStackCanvas({ progress }: { progress: number }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const progressRef = useRef(progress);
  const mouseRef = useRef({ x: 0, y: 0 });
  progressRef.current = progress;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? false),
      { rootMargin: '250px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{ width: '100%', height: '100%' }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        mouseRef.current.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * -2;
      }}
    >
      <Canvas
        frameloop={isVisible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8.2], fov: 42 }}
        shadows
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 8]} intensity={1.15} castShadow />
        <group>
          {POSTERS.map((spec) => (
            <PosterCardMesh
              key={spec.id}
              spec={spec}
              progressRef={progressRef}
              mouseRef={mouseRef}
            />
          ))}
        </group>
        <OutroRings progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
