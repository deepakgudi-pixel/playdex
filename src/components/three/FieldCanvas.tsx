import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uFlipY;
  uniform float uShift;
  uniform float uDensity;

  vec3 getPaletteColor(float t) {
    // 4-step retro 2000-2010 palette: Cream -> Accent Orange -> Cobalt -> Obsidian -> Cream
    vec3 cCream = vec3(0.953, 0.937, 0.894);
    vec3 cAccent = vec3(1.0, 0.333, 0.0);
    vec3 cCobalt = vec3(0.137, 0.20, 0.353);
    vec3 cDark = vec3(0.043, 0.051, 0.075);

    float p = fract(t) * 4.0;
    if (p < 1.0) return mix(cCream, cAccent, smoothstep(0.15, 0.85, p));
    if (p < 2.0) return mix(cAccent, cCobalt, smoothstep(0.15, 0.85, p - 1.0));
    if (p < 3.0) return mix(cCobalt, cDark, smoothstep(0.15, 0.85, p - 2.0));
    return mix(cDark, cCream, smoothstep(0.15, 0.85, p - 3.0));
  }

  void main() {
    vec2 px = vUv * uResolution;
    float tileSize = max(14.0, uResolution.x / uDensity);
    vec2 grid = px / tileSize;
    vec2 cell = floor(grid);
    vec2 local = fract(grid);

    // Distance to mouse for gentle interactive ripple
    vec2 mousePx = uMouse * uResolution;
    float dist = distance(px, mousePx);
    float mouseWave = exp(-dist / (tileSize * 5.0)) * uHover * 0.24;

    // Stepped wave across cell coordinates (creates authentic chandebootcamp pixelated horizon)
    float yNorm = (cell.y * tileSize) / max(uResolution.y, 1.0);
    if (uFlipY > 0.5) yNorm = 1.0 - yNorm;
    float xNorm = (cell.x * tileSize) / max(uResolution.x, 1.0);

    float wave = sin(xNorm * 4.2 + uTime * 0.55 + uShift) * 0.14
               + cos(xNorm * 7.5 - uTime * 0.35) * 0.06;

    // Quantize wave into crisp pixel steps
    float steppedBand = floor((yNorm + wave + mouseWave + uTime * 0.05) * 14.0) / 14.0;
    vec3 baseCol = getPaletteColor(steppedBand);

    // 3D beveled pillow shading inside each tile
    float edge = 0.14;
    float bevelLeft = smoothstep(0.0, edge, local.x);
    float bevelRight = smoothstep(1.0, 1.0 - edge, local.x);
    float bevelBottom = smoothstep(0.0, edge, local.y);
    float bevelTop = smoothstep(1.0, 1.0 - edge, local.y);

    float bevelMask = bevelLeft * bevelRight * bevelBottom * bevelTop;
    float highlight = (1.0 - local.x * 0.5) * 0.14 + local.y * 0.14;
    float shadow = (1.0 - bevelMask) * 0.32;

    vec3 finalCol = baseCol * (0.88 + highlight) - vec3(shadow * 0.45);
    // Subtle dark mortar seam between tiles
    float seam = step(0.04, local.x) * step(local.x, 0.96) * step(0.04, local.y) * step(local.y, 0.96);
    finalCol = mix(finalCol * 0.45, finalCol, seam);

    gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
  }
`;

interface FieldMeshProps {
  flipY: boolean;
  shift: number;
  density: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number; hover: number }>;
}

function FieldMesh({ flipY, shift, density, mouseRef }: FieldMeshProps) {
  const { viewport, size } = useThree();
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uFlipY: { value: flipY ? 1 : 0 },
      uShift: { value: shift },
      uDensity: { value: density },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    matRef.current.uniforms.uResolution.value.set(size.width, size.height);
    matRef.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, mouseRef.current.y),
      0.12
    );
    matRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uHover.value,
      mouseRef.current.hover,
      0.1
    );
    matRef.current.uniforms.uFlipY.value = flipY ? 1 : 0;
    matRef.current.uniforms.uShift.value = shift;
    matRef.current.uniforms.uDensity.value = density;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}

interface FieldCanvasProps {
  className?: string;
  flipY?: boolean;
  shift?: number;
  density?: number;
}

export function FieldCanvas({
  className,
  flipY = false,
  shift = 0,
  density = 32,
}: FieldCanvasProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const mouseRef = useRef({ x: 0.5, y: 0.5, hover: 0 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '180px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
        mouseRef.current.y = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
        mouseRef.current.hover = 1;
      }}
      onPointerLeave={() => {
        mouseRef.current.hover = 0;
      }}
    >
      <Canvas
        frameloop={isVisible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        orthographic
        camera={{ zoom: 100, position: [0, 0, 5] }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <FieldMesh
          flipY={flipY}
          shift={shift}
          density={density}
          mouseRef={mouseRef}
        />
      </Canvas>
    </div>
  );
}
