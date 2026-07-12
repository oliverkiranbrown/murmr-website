'use client';

import { useEffect, useRef } from 'react';

export const MURMURATION_CONFIG = {
  birdCount: 550,
  dotSize: 1.6,
  opacity: 0.9,
  color: '#0d0d0d',

  separation: 10,
  alignment: 50,
  cohesion: 80,

  maxSpeed: 1.2,
  drift: 0.25,
  turbulence: 0.3,

  forceScale: 0.9,
  globalCohesion: 0.06,
  worldPad: 0.22,
  boundaryMargin: 200,
  boundaryStrength: 1.3,

  predatorEnabled: true,
  predatorRadius: 130,
  predatorPush: 1.6,
} as const;

type Bird = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  speedVar: number;
  noiseAng: number;
};

export default function StarlingMurmuration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const cfg = MURMURATION_CONFIG;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let DPR = 1;

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = W * DPR;
      canvas!.height = H * DPR;
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function makeBird(cx: number, cy: number, r: number): Bird {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.random() * r;
      const va = Math.random() * Math.PI * 2;
      return {
        x: cx + Math.cos(ang) * rad,
        y: cy + Math.sin(ang) * rad,
        vx: Math.cos(va) * 0.6,
        vy: Math.sin(va) * 0.6,
        depth: 0.7 + Math.random() * 0.6,
        speedVar: 0.85 + Math.random() * 0.3,
        noiseAng: Math.random() * Math.PI * 2,
      };
    }

    let birds: Bird[] = [];
    function seedBirds(n: number) {
      const cx = W * 0.5;
      const cy = H * 0.42;
      const clusterR = Math.min(W, H) * 0.24;
      birds = Array.from({ length: n }, () => makeBird(cx, cy, clusterR));
    }
    seedBirds(cfg.birdCount);

    let windAngle = Math.random() * Math.PI * 2;

    const pointer = { x: -9999, y: -9999, active: false };
    function onPointerMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }
    function onPointerLeave() {
      pointer.active = false;
    }
    if (cfg.predatorEnabled) {
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerleave', onPointerLeave);
    }

    let grid = new Map<number, Bird[]>();
    let cellSize = 100;
    function cellKey(cx: number, cy: number) {
      return cx * 100000 + cy;
    }
    function buildGrid() {
      cellSize = Math.max(cfg.separation + cfg.alignment + cfg.cohesion, 24);
      grid = new Map();
      for (const b of birds) {
        const cx = Math.floor(b.x / cellSize);
        const cy = Math.floor(b.y / cellSize);
        const key = cellKey(cx, cy);
        let arr = grid.get(key);
        if (!arr) {
          arr = [];
          grid.set(key, arr);
        }
        arr.push(b);
      }
    }
    function forEachNeighbor(b: Bird, cb: (o: Bird) => void) {
      const cx = Math.floor(b.x / cellSize);
      const cy = Math.floor(b.y / cellSize);
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const arr = grid.get(cellKey(cx + dx, cy + dy));
          if (!arr) continue;
          for (let i = 0; i < arr.length; i++) {
            const other = arr[i];
            if (other !== b) cb(other);
          }
        }
      }
    }

    function boundaryForce(x: number, y: number) {
      const xMin = -W * cfg.worldPad;
      const xMax = W * (1 + cfg.worldPad);
      const yMin = -H * cfg.worldPad;
      const yMax = H * (1 + cfg.worldPad);
      let fx = 0;
      let fy = 0;
      if (x < xMin + cfg.boundaryMargin) fx += (xMin + cfg.boundaryMargin - x) / cfg.boundaryMargin;
      else if (x > xMax - cfg.boundaryMargin) fx -= (x - (xMax - cfg.boundaryMargin)) / cfg.boundaryMargin;
      if (y < yMin + cfg.boundaryMargin) fy += (yMin + cfg.boundaryMargin - y) / cfg.boundaryMargin;
      else if (y > yMax - cfg.boundaryMargin) fy -= (y - (yMax - cfg.boundaryMargin)) / cfg.boundaryMargin;
      return { fx, fy };
    }

    function limit(vx: number, vy: number, max: number) {
      const m = Math.hypot(vx, vy);
      if (m > max) return { x: (vx / m) * max, y: (vy / m) * max };
      return { x: vx, y: vy };
    }

    function updateBird(b: Bird, dt: number, centroidX: number, centroidY: number) {
      const zoneRadius = cfg.separation + cfg.alignment + cfg.cohesion;
      const zoneRadiusSq = zoneRadius * zoneRadius;
      const sepThresh = cfg.separation / zoneRadius;
      const aliThresh = (cfg.separation + cfg.alignment) / zoneRadius;

      let ax = 0;
      let ay = 0;

      forEachNeighbor(b, (other) => {
        const dx = other.x - b.x;
        const dy = other.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 0.01 || distSq > zoneRadiusSq) return;

        const dist = Math.sqrt(distSq);
        const dirx = dx / dist;
        const diry = dy / dist;
        const percent = distSq / zoneRadiusSq;

        if (percent < sepThresh) {
          const f = sepThresh / Math.max(percent, 0.0001) - 1;
          ax -= dirx * f;
          ay -= diry * f;
        } else if (percent < aliThresh) {
          const adj = (percent - sepThresh) / (aliThresh - sepThresh);
          const f = 0.5 - Math.cos(adj * Math.PI * 2) * 0.5 + 0.5;
          const ovm = Math.hypot(other.vx, other.vy) || 1;
          ax += (other.vx / ovm) * f;
          ay += (other.vy / ovm) * f;
        } else {
          const threshDelta = 1 - aliThresh;
          const adj = threshDelta === 0 ? 1 : (percent - aliThresh) / threshDelta;
          const f = 0.5 - (Math.cos(adj * Math.PI * 2) * -0.5 + 0.5);
          ax += dirx * f;
          ay += diry * f;
        }
      });

      const gx = centroidX - b.x;
      const gy = centroidY - b.y;
      const gm = Math.hypot(gx, gy) || 1;
      ax += (gx / gm) * cfg.globalCohesion;
      ay += (gy / gm) * cfg.globalCohesion;

      ax += Math.cos(windAngle) * cfg.drift;
      ay += Math.sin(windAngle) * cfg.drift;

      b.noiseAng += (Math.random() - 0.5) * 1.4;
      ax += Math.cos(b.noiseAng) * cfg.turbulence;
      ay += Math.sin(b.noiseAng) * cfg.turbulence;

      if (cfg.predatorEnabled && pointer.active) {
        const px = b.x - pointer.x;
        const py = b.y - pointer.y;
        const pd = Math.hypot(px, py);
        if (pd < cfg.predatorRadius && pd > 0.01) {
          const f = (1 - pd / cfg.predatorRadius) * cfg.predatorPush;
          ax += (px / pd) * f;
          ay += (py / pd) * f;
        }
      }

      const bf = boundaryForce(b.x, b.y);
      ax += bf.fx * cfg.boundaryStrength;
      ay += bf.fy * cfg.boundaryStrength;

      const v = limit(
        b.vx + ax * cfg.forceScale * dt * 0.02,
        b.vy + ay * cfg.forceScale * dt * 0.02,
        cfg.maxSpeed * b.speedVar
      );
      b.vx = v.x;
      b.vy = v.y;

      b.x += b.vx * dt * 2.2;
      b.y += b.vy * dt * 2.2;
    }

    let last = performance.now();
    let rafId = 0;
    let running = true;

    function frame(now: number) {
      if (!running) return;
      const dt = Math.min((now - last) / 16.67, 2.5);
      last = now;

      ctx!.clearRect(0, 0, W, H);

      if (!reduceMotion) {
        windAngle += (Math.random() - 0.5) * 0.01 * dt;
        buildGrid();
        let sx = 0;
        let sy = 0;
        for (const b of birds) {
          sx += b.x;
          sy += b.y;
        }
        const cx = sx / birds.length;
        const cy = sy / birds.length;
        for (const b of birds) updateBird(b, dt, cx, cy);
      }

      ctx!.fillStyle = cfg.color;
      ctx!.globalAlpha = cfg.opacity;
      for (const b of birds) {
        const s = cfg.dotSize * b.depth;
        ctx!.fillRect(b.x - s / 2, b.y - s / 2, s, s);
      }

      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    function onVisibilityChange() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else {
        running = true;
        last = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (cfg.predatorEnabled) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
