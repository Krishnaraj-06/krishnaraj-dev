"use client";

import { useEffect, useRef, useState } from "react";
import type { ThemeMode } from "@/components/ThemeToggle";

export interface SymbioteDetail {
  to: ThemeMode;
  x: number;
  y: number;
  maxRadius: number;
  duration: number;
}

interface TendrilSeed {
  angle: number;
  lengthFactor: number;
  baseWidth: number;
  waveFreq: number;
  waveAmp: number;
  phase: number;
  curlBias: number;
  hasBranch: boolean;
  branchT: number;
  branchSign: number;
  crimsonTint: boolean;
}

interface DropletSeed {
  angle: number;
  offset: number;
  size: number;
  speed: number;
}

/** Shared easing curves so Canvas tendrils and CSS View Transition clip-path stay locked within 1px */
export function easeSymbioteExpand(p: number): number {
  // Smooth organic creep across the viewport
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 1.68);
}

export function easeSymbioteRetract(p: number): number {
  // Steady accelerating recoil back into the Sun button
  const clamped = Math.min(1, Math.max(0, p));
  return Math.pow(clamped, 1.55);
}

function buildTendrils(count: number): TendrilSeed[] {
  const list: TendrilSeed[] = [];
  for (let i = 0; i < count; i++) {
    const jitter = (((i * 73) % 100) / 100 - 0.5) * ((Math.PI * 2) / count) * 0.65;
    list.push({
      angle: (i / count) * Math.PI * 2 + jitter,
      lengthFactor: 0.22 + (((i * 37) % 100) / 100) * 0.34,
      baseWidth: 22 + (((i * 53) % 100) / 100) * 26,
      waveFreq: 2.2 + (((i * 19) % 100) / 100) * 2.4,
      waveAmp: 16 + (((i * 41) % 100) / 100) * 32,
      phase: ((i * 29) % 100) * 0.0628,
      curlBias: (((i * 61) % 100) / 100 - 0.5) * 0.85,
      hasBranch: true,
      branchT: 0.34 + (((i * 17) % 100) / 100) * 0.32,
      branchSign: i % 2 === 0 ? 1 : -1,
      crimsonTint: i % 6 === 0,
    });
  }
  return list;
}

function buildDroplets(count: number): DropletSeed[] {
  const list: DropletSeed[] = [];
  for (let i = 0; i < count; i++) {
    list.push({
      angle: ((i * 137.5) % 360) * (Math.PI / 180),
      offset: 18 + ((i * 47) % 140),
      size: 1.8 + ((i * 13) % 4),
      speed: 0.8 + ((i * 23) % 10) * 0.08,
    });
  }
  return list;
}

export function SymbioteCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let endTimer = 0;

    const drawTaperedTendril = (
      ctx: CanvasRenderingContext2D,
      points: Array<{ x: number; y: number }>,
      baseWidth: number,
      crimsonTint: boolean,
      isRetract: boolean
    ) => {
      if (points.length < 3) return;
      const leftPts: Array<{ x: number; y: number }> = [];
      const rightPts: Array<{ x: number; y: number }> = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const next = points[Math.min(points.length - 1, i + 1)];
        const prev = points[Math.max(0, i - 1)];
        const tx = next.x - prev.x;
        const ty = next.y - prev.y;
        const len = Math.hypot(tx, ty) || 1;
        const nx = -ty / len;
        const ny = tx / len;

        const frac = i / (points.length - 1);
        // Organic taper: thick muscular root tapering smoothly to razor tip
        const halfW = baseWidth * 0.5 * Math.pow(1 - frac, 1.45);
        leftPts.push({ x: p.x + nx * halfW, y: p.y + ny * halfW });
        rightPts.push({ x: p.x - nx * halfW, y: p.y - ny * halfW });
      }

      // Main pitch-black symbiote body
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i < leftPts.length; i++) {
        ctx.lineTo(leftPts[i].x, leftPts[i].y);
      }
      for (let i = rightPts.length - 1; i >= 0; i--) {
        ctx.lineTo(rightPts[i].x, rightPts[i].y);
      }
      ctx.closePath();

      if (crimsonTint && !isRetract) {
        ctx.shadowColor = "rgba(220, 38, 38, 0.35)";
        ctx.shadowBlur = 10;
      } else {
        ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
        ctx.shadowBlur = 6;
      }
      ctx.fillStyle = "#060609";
      ctx.fill();
      ctx.restore();

      // Glossy 3D wet liquid-symbiote specular rim highlight along one flank
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < points.length - 1; i++) {
        const p = points[i];
        const l = leftPts[i];
        const hx = p.x * 0.45 + l.x * 0.55;
        const hy = p.y * 0.45 + l.y * 0.55;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.strokeStyle = crimsonTint
        ? "rgba(248, 113, 113, 0.42)"
        : "rgba(255, 255, 255, 0.38)";
      ctx.lineWidth = Math.max(0.9, baseWidth * 0.11);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();
    };

    const onSymbiotePrep = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      canvas.dataset.symbioteActive = "true";
      setActive(true);
    };

    const onSymbioteStart = (ev: Event) => {
      const detail = (ev as CustomEvent<SymbioteDetail>).detail;
      if (!detail) return;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      window.cancelAnimationFrame(rafId);
      window.clearTimeout(endTimer);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      canvas.dataset.symbioteActive = "true";
      setActive(true);

      const tendrils = buildTendrils(48);
      const droplets = buildDroplets(36);
      const isRetract = detail.to === "light";
      const startTime = performance.now();
      const { x: ox, y: oy, maxRadius, duration } = detail;

      const renderFrame = (now: number) => {
        const rawP = Math.min(1, (now - startTime) / duration);
        ctx.clearRect(0, 0, w, h);

        const radius = isRetract
          ? maxRadius * (1 - easeSymbioteRetract(rawP))
          : maxRadius * easeSymbioteExpand(rawP);

        // Tendril reach peaks cleanly mid-sweep then merges cleanly at completion
        const reachEnvelope = isRetract
          ? Math.sin(Math.min(1, rawP * 1.05) * Math.PI) * 0.9 + (1 - rawP) * 0.3
          : 0.28 + Math.sin(rawP * Math.PI) * 0.85;

        // 1. Thick organic undulating black collar straddling the exact clipPath circle (no gap, no crossing)
        if (radius > 4 && rawP < 0.995) {
          ctx.save();
          ctx.beginPath();
          const lobes = 96;
          for (let i = 0; i <= lobes; i++) {
            const a = (i / lobes) * Math.PI * 2;
            const waveOut =
              Math.abs(Math.sin(a * 9 + rawP * 10)) * 24 +
              Math.abs(Math.cos(a * 17 - rawP * 14)) * 16;
            const ringR = Math.max(0, radius + 12 + waveOut * reachEnvelope);
            const px = ox + Math.cos(a) * ringR;
            const py = oy + Math.sin(a) * ringR;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();

          // Hollow inner cutout strictly inside `radius` so the dark UI stays unobstructed inside and seamlessly meets the ink
          const innerBase = Math.max(0, radius - 10);
          if (innerBase > 14) {
            for (let i = lobes; i >= 0; i--) {
              const a = (i / lobes) * Math.PI * 2;
              const waveIn =
                Math.abs(Math.sin(a * 11 - rawP * 9)) * 16 * reachEnvelope;
              const ir = Math.max(0, innerBase - waveIn);
              const ix = ox + Math.cos(a) * ir;
              const iy = oy + Math.sin(a) * ir;
              if (i === lobes) ctx.moveTo(ix, iy);
              else ctx.lineTo(ix, iy);
            }
            ctx.closePath();
          }
          ctx.fillStyle = "#060609";
          ctx.fill("evenodd");
          ctx.restore();
        }

        // 2. Crawling / retracting glossy 3D Venom tendrils
        const segs = 8;
        const retractSuck = isRetract ? Math.min(1, (1 - rawP) * 5.5) : 1;
        for (const tSeed of tendrils) {
          const baseDist = Math.max(0, radius - 14);
          const len =
            (95 + maxRadius * tSeed.lengthFactor * 0.44) *
            Math.max(0.08, reachEnvelope) *
            retractSuck;

          if (len < 6) continue;

          const pts: Array<{ x: number; y: number }> = [];
          for (let s = 0; s <= segs; s++) {
            const f = s / segs;
            const curAngle =
              tSeed.angle +
              tSeed.curlBias * f * f * (isRetract ? -1.1 : 1.1) +
              Math.sin(tSeed.phase + f * tSeed.waveFreq + rawP * 11) *
                0.17 *
                f;

            const radial = baseDist + len * f;
            const perpWave =
              Math.sin(tSeed.phase + f * tSeed.waveFreq * 2 + rawP * 12) *
              tSeed.waveAmp *
              f *
              reachEnvelope;

            const px =
              ox +
              Math.cos(curAngle) * radial -
              Math.sin(curAngle) * perpWave * 0.32;
            const py =
              oy +
              Math.sin(curAngle) * radial +
              Math.cos(curAngle) * perpWave * 0.32;
            pts.push({ x: px, y: py });
          }

          drawTaperedTendril(
            ctx,
            pts,
            tSeed.baseWidth * Math.min(1.15, 0.55 + reachEnvelope * 0.65),
            tSeed.crimsonTint,
            isRetract
          );

          // Secondary branching whip-barb off the primary tendril
          if (tSeed.hasBranch && len > 42) {
            const bIdx = Math.floor(segs * tSeed.branchT);
            const rootPt = pts[bIdx];
            const branchPts: Array<{ x: number; y: number }> = [rootPt];
            const bLen = len * 0.42;
            const bAngle = tSeed.angle + tSeed.branchSign * 0.48;
            for (let bs = 1; bs <= 4; bs++) {
              const bf = bs / 4;
              const bend = bAngle + tSeed.branchSign * 0.35 * bf;
              branchPts.push({
                x: rootPt.x + Math.cos(bend) * bLen * bf,
                y: rootPt.y + Math.sin(bend) * bLen * bf,
              });
            }
            drawTaperedTendril(
              ctx,
              branchPts,
              tSeed.baseWidth * 0.45,
              tSeed.crimsonTint,
              isRetract
            );
          }
        }

        // 3. Trailing ink droplets (or golden sun sparks when retracting to Light)
        for (const d of droplets) {
          const travel = radius + d.offset * reachEnvelope * d.speed;
          const dx = ox + Math.cos(d.angle + rawP * 0.4) * travel;
          const dy = oy + Math.sin(d.angle + rawP * 0.4) * travel;
          const alpha = Math.sin(rawP * Math.PI) * 0.85;
          if (alpha <= 0.02) continue;

          ctx.save();
          ctx.beginPath();
          ctx.arc(dx, dy, d.size, 0, Math.PI * 2);
          ctx.fillStyle = isRetract
            ? `rgba(255, 216, 77, ${alpha})`
            : `rgba(8, 8, 12, ${alpha})`;
          ctx.fill();
          ctx.restore();
        }

        // 4. Brief demon crimson-gold eye glint inside darkness during Light -> Dark takeover
        if (!isRetract && rawP > 0.18 && rawP < 0.78) {
          const eyeP = (rawP - 0.18) / 0.6;
          const eyeAlpha = Math.sin(eyeP * Math.PI) * 0.88;
          const cx = ox * 0.35 + w * 0.5 * 0.65;
          const cy = oy * 0.25 + h * 0.42 * 0.75;
          const distFromOrigin = Math.hypot(cx - ox, cy - oy);
          if (radius > distFromOrigin + 45 && eyeAlpha > 0.04) {
            ctx.save();
            ctx.globalAlpha = eyeAlpha;
            ctx.translate(cx, cy);
            const s = 0.86 + eyeP * 0.22;
            ctx.scale(s, s);
            ctx.shadowColor = "rgba(239, 68, 68, 0.7)";
            ctx.shadowBlur = 14;
            ctx.fillStyle = "#ef4444";

            // Left slanted eye
            ctx.beginPath();
            ctx.moveTo(-36, -6);
            ctx.quadraticCurveTo(-18, -11, -8, 4);
            ctx.quadraticCurveTo(-22, 8, -36, -6);
            ctx.fill();

            // Right slanted eye
            ctx.beginPath();
            ctx.moveTo(36, -6);
            ctx.quadraticCurveTo(18, -11, 8, 4);
            ctx.quadraticCurveTo(22, 8, 36, -6);
            ctx.fill();

            // Tiny inner amber glint
            ctx.fillStyle = "#ffd84d";
            ctx.beginPath();
            ctx.arc(-18, -1, 2.1, 0, Math.PI * 2);
            ctx.arc(18, -1, 2.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        if (rawP < 1) {
          rafId = window.requestAnimationFrame(renderFrame);
        } else {
          ctx.clearRect(0, 0, w, h);
          canvas.dataset.symbioteActive = "false";
          setActive(false);
        }
      };

      // Synchronously paint initial burst frame before ViewTransition settles
      renderFrame(startTime + 18);
      rafId = window.requestAnimationFrame(renderFrame);

      endTimer = window.setTimeout(() => {
        window.cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, w, h);
        canvas.dataset.symbioteActive = "false";
        setActive(false);
      }, duration + 80);
    };

    window.addEventListener("portfolio-symbiote-prep", onSymbiotePrep);
    window.addEventListener("portfolio-symbiote-start", onSymbioteStart);
    return () => {
      window.removeEventListener("portfolio-symbiote-prep", onSymbiotePrep);
      window.removeEventListener("portfolio-symbiote-start", onSymbioteStart);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(endTimer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-symbiote-active={active ? "true" : "false"}
      className="symbiote-canvas pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}
