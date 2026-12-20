"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useThemeMode, type ThemeMode } from "@/components/ThemeToggle";

type PetMood = "perched" | "trotting" | "sitting" | "napping" | "celebrating";

interface BurstState {
  id: number;
  mode: ThemeMode;
}

const HOME_PADDING_TOP_DESKTOP = 72;
const HOME_PADDING_TOP_MOBILE = 66;
const HOME_PADDING_LEFT_DESKTOP = 24;
const HOME_PADDING_LEFT_MOBILE = 14;
const PET_SIZE = 44;

function getHomeCoords() {
  if (typeof window === "undefined") {
    return { x: HOME_PADDING_LEFT_DESKTOP, y: HOME_PADDING_TOP_DESKTOP };
  }
  const isSmall = window.innerWidth < 640;
  return {
    x: isSmall ? HOME_PADDING_LEFT_MOBILE : HOME_PADDING_LEFT_DESKTOP,
    y: isSmall ? HOME_PADDING_TOP_MOBILE : HOME_PADDING_TOP_DESKTOP,
  };
}

export function CursorPet() {
  const petWrapRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(getHomeCoords());
  const velRef = useRef({ vx: 0, vy: 0 });
  const targetRef = useRef(getHomeCoords());
  const pointerActiveRef = useRef(false);
  const lastMoveAtRef = useRef(0);
  const facingRef = useRef<1 | -1>(1);
  const pausedRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const theme = useThemeMode();
  const [paused, setPaused] = useState(false);
  const [mood, setMood] = useState<PetMood>("perched");
  const [facing, setFacing] = useState<1 | -1>(1);
  const [burst, setBurst] = useState<BurstState | null>(null);
  const [demonHorns, setDemonHorns] = useState(false);
  const [petCount, setPetCount] = useState(0);

  const moodRef = useRef<PetMood>("perched");
  const setMoodSafe = useCallback((next: PetMood) => {
    if (moodRef.current === next) return;
    moodRef.current = next;
    setMood(next);
  }, []);

  // Celebrate Light <-> Dark theme switches differently (demon takeover vs dawn bloom)
  useEffect(() => {
    let burstTimer: number | undefined;
    let hornTimer: number | undefined;
    const onThemeSwitch = (e: Event) => {
      const detail = (e as CustomEvent<{ to?: ThemeMode }>).detail;
      const nextMode = detail?.to ?? "light";
      setBurst({ id: Date.now(), mode: nextMode });
      setMoodSafe("celebrating");

      window.clearTimeout(hornTimer);
      if (nextMode === "dark") {
        setDemonHorns(true);
        hornTimer = window.setTimeout(() => {
          setDemonHorns(false);
        }, 2800);
      } else {
        setDemonHorns(false);
      }

      window.clearTimeout(burstTimer);
      burstTimer = window.setTimeout(() => {
        setBurst(null);
        if (pausedRef.current) {
          setMoodSafe("napping");
        } else if (pointerActiveRef.current) {
          setMoodSafe("sitting");
        } else {
          setMoodSafe("perched");
        }
      }, 1150);
    };

    window.addEventListener("portfolio-theme-switch", onThemeSwitch);
    return () => {
      window.removeEventListener("portfolio-theme-switch", onThemeSwitch);
      window.clearTimeout(burstTimer);
      window.clearTimeout(hornTimer);
    };
  }, [setMoodSafe]);

  // Main physics loop following the user's pointer smoothly on compositor thread
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMotionChange = () => {
      reducedMotionRef.current = mq.matches;
      if (mq.matches) {
        const home = getHomeCoords();
        posRef.current = home;
        targetRef.current = home;
        if (petWrapRef.current) {
          petWrapRef.current.style.transform = `translate3d(${home.x}px, ${home.y}px, 0)`;
        }
      }
    };
    mq.addEventListener("change", onMotionChange);

    const homeInit = getHomeCoords();
    posRef.current = homeInit;
    targetRef.current = homeInit;
    if (petWrapRef.current) {
      petWrapRef.current.style.transform = `translate3d(${homeInit.x}px, ${homeInit.y}px, 0)`;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (pausedRef.current || reducedMotionRef.current) return;
      if (e.pointerType === "touch") return;

      pointerActiveRef.current = true;
      lastMoveAtRef.current = performance.now();

      // Keep a gentle offset beside the cursor so it never blocks clickable targets
      const curX = posRef.current.x + PET_SIZE / 2;
      const sideOffset = curX <= e.clientX ? -48 : 22;
      const clampedX = Math.max(
        10,
        Math.min(window.innerWidth - PET_SIZE - 10, e.clientX + sideOffset)
      );
      const clampedY = Math.max(
        68,
        Math.min(window.innerHeight - PET_SIZE - 14, e.clientY + 10)
      );
      targetRef.current = { x: clampedX, y: clampedY };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current || reducedMotionRef.current) return;
      if (e.pointerType !== "touch") return;
      // On touch devices, let taps attract the pet playfully if not tapping a control
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest("button, a, input, summary, dialog")) return;

      pointerActiveRef.current = true;
      lastMoveAtRef.current = performance.now();
      targetRef.current = {
        x: Math.max(10, Math.min(window.innerWidth - PET_SIZE - 10, e.clientX - 22)),
        y: Math.max(70, Math.min(window.innerHeight - PET_SIZE - 14, e.clientY - 52)),
      };
    };

    const onResize = () => {
      if (!pointerActiveRef.current || pausedRef.current) {
        targetRef.current = getHomeCoords();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let lastFrameAt = performance.now();
    const WALK_SPEED = 88; // Gentle walking speed (px/sec) so Mochi walks visibly step-by-step
    const HOME_SPEED = 135;

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
      lastFrameAt = now;
      const home = getHomeCoords();

      if (pausedRef.current || reducedMotionRef.current) {
        targetRef.current = home;
      }

      const pos = posRef.current;
      const target = targetRef.current;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 1.2) {
        const maxSpeed = pausedRef.current ? HOME_SPEED : WALK_SPEED;
        const arriveRamp = Math.min(1, dist / 34);
        const speedTarget = maxSpeed * (0.35 + 0.65 * arriveRamp);
        const desiredVx = (dx / dist) * speedTarget;
        const desiredVy = (dy / dist) * speedTarget;

        // Smooth steering inertia gives an organic curved walk rather than snapping directly
        const steer = 1 - Math.exp(-8 * dt);
        velRef.current.vx += (desiredVx - velRef.current.vx) * steer;
        velRef.current.vy += (desiredVy - velRef.current.vy) * steer;

        const stepX = velRef.current.vx * dt;
        const stepY = velRef.current.vy * dt;
        if (Math.hypot(stepX, stepY) >= dist) {
          pos.x = target.x;
          pos.y = target.y;
          velRef.current.vx = 0;
          velRef.current.vy = 0;
        } else {
          pos.x += stepX;
          pos.y += stepY;
        }
      } else {
        pos.x = target.x;
        pos.y = target.y;
        velRef.current.vx = 0;
        velRef.current.vy = 0;
      }

      const speed = Math.hypot(velRef.current.vx, velRef.current.vy);

      if (Math.abs(dx) > 4 && speed > 8) {
        const nextFacing: 1 | -1 = dx >= 0 ? 1 : -1;
        if (facingRef.current !== nextFacing) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
      }

      if (petWrapRef.current) {
        petWrapRef.current.style.transform = `translate3d(${pos.x.toFixed(
          2
        )}px, ${pos.y.toFixed(2)}px, 0)`;
      }

      if (moodRef.current !== "celebrating") {
        if (pausedRef.current) {
          setMoodSafe(dist < 6 ? "napping" : "trotting");
        } else if (speed > 10 || dist > 6) {
          setMoodSafe("trotting");
        } else if (pointerActiveRef.current) {
          setMoodSafe("sitting");
        } else {
          setMoodSafe("perched");
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [setMoodSafe]);

  const togglePause = () => {
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    if (next) {
      pointerActiveRef.current = false;
      targetRef.current = getHomeCoords();
      setMoodSafe("napping");
    } else {
      setPetCount((c) => c + 1);
      setMoodSafe("celebrating");
      window.setTimeout(() => {
        if (!pausedRef.current) {
          setMoodSafe(pointerActiveRef.current ? "sitting" : "perched");
        }
      }, 650);
    }
  };

  const isDark = theme === "dark";
  const isTrotting = mood === "trotting";
  const isCelebrating = mood === "celebrating";
  const isNapping = mood === "napping";

  // Cute palette adapts gracefully between crisp warm paper (light) and sleek monochrome moonlit (dark)
  const coatFill = isDark ? "#f4f3ef" : "#fff7dc";
  const patchFill = isDark ? "#232734" : "#ffd84d";
  const earInner = isDark ? "#8db8ff" : "#f5a9cb";
  const blushColor = isDark ? "#8db8ff" : "#ff8ba7";
  const collarColor = isDark ? "#8db8ff" : "#ff7a45";
  const outlineColor = isDark ? "#0d0e12" : "#14140f";

  return (
    <>
      {/* Top-corner perch control tucked cleanly beside Mochi below the header */}
      <div className="fixed top-[77px] left-[62px] z-30 flex items-center gap-1.5 sm:top-[82px] sm:left-[74px]">
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Wake corner companion" : "Rest corner companion"}
          title={paused ? "Wake Mochi to follow cursor" : "Call Mochi back to corner"}
          className="group inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-surface)_82%,transparent)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[var(--text-muted)] backdrop-blur-sm transition-colors hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
        >
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full transition-colors ${
              paused
                ? "bg-[var(--text-muted)]"
                : isDark
                  ? "bg-[#8db8ff]"
                  : "bg-[#f59e0b]"
            }`}
            aria-hidden="true"
          />
          <span>{paused ? "Napping" : "Mochi"}</span>
          {petCount > 0 && (
            <span className="text-[9px] opacity-75" aria-hidden="true">
              ♥
            </span>
          )}
        </button>
      </div>

      {/* Cursor-following cute little studio Shiba/Cat SVG */}
      <div
        ref={petWrapRef}
        aria-hidden="true"
        className="pet-home-pos pointer-events-none fixed top-0 left-0 z-30 will-change-transform"
        style={{ width: PET_SIZE, height: PET_SIZE }}
      >
        {/* Theme-switch celebration burst particles (demon embers in dark, sun/heart in light) */}
        {burst && (
          <div key={burst.id} className="pet-burst-wrap">
            {burst.mode === "dark" ? (
              <>
                <span className="pet-particle pet-p1 text-[#ef4444]">✦</span>
                <span className="pet-particle pet-p2 text-[#a855f7]">☾</span>
                <span className="pet-particle pet-p3 text-[#ffd84d]">✦</span>
                <span className="pet-particle pet-p4 text-[#ef4444]">·</span>
              </>
            ) : (
              <>
                <span className="pet-particle pet-p1 text-[#f59e0b]">☀</span>
                <span className="pet-particle pet-p2 text-[#ff7a45]">✦</span>
                <span className="pet-particle pet-p3 text-[#f5a9cb]">♥</span>
                <span className="pet-particle pet-p4 text-[#ffd84d]">✦</span>
              </>
            )}
          </div>
        )}

        {/* Sleepy Zzz bubble when paused in corner */}
        {isNapping && (
          <span className="pet-zzz font-[family-name:var(--font-pixel)] text-[11px] font-bold text-[var(--text-secondary)]">
            z
          </span>
        )}

        <div
          className={`pet-rig ${isTrotting ? "pet-is-trotting" : ""} ${
            isCelebrating ? "pet-is-celebrating" : ""
          } ${isNapping ? "pet-is-napping" : ""}`}
        >
          <div
            className="transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${facing})` }}
          >
            <svg
              width={PET_SIZE}
              height={PET_SIZE}
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_4px_10px_rgba(20,20,15,0.16)]"
            >
              {/* Soft ground shadow */}
              <ellipse
                cx="24"
                cy="43"
                rx={isTrotting ? "10" : "12"}
                ry="2.6"
                fill={isDark ? "rgba(0,0,0,0.45)" : "rgba(20,20,15,0.16)"}
              />

              {/* Wagging curved tail */}
              <g className="pet-tail">
                <path
                  d="M12 31C6.5 30 5 22.5 9.5 20.5C12.2 19.3 14 22 13 25"
                  fill={patchFill}
                  stroke={outlineColor}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Back legs */}
              <g className="pet-leg-back">
                <rect
                  x="13.5"
                  y="34.5"
                  width="4.4"
                  height="7"
                  rx="2.2"
                  fill={coatFill}
                  stroke={outlineColor}
                  strokeWidth="2"
                />
              </g>

              {/* Chubby little body */}
              <rect
                x="11.5"
                y="23.5"
                width="21"
                height="13.5"
                rx="6.75"
                fill={coatFill}
                stroke={outlineColor}
                strokeWidth="2.1"
              />
              {/* Saddle patch */}
              <path
                d="M13.5 25C17 24 21 24.4 23.2 27.5C20 29.8 14.2 30 12.6 28.4C12.3 27 12.7 25.8 13.5 25Z"
                fill={patchFill}
              />

              {/* Tiny collar / scarf */}
              <path
                d="M23 24.5C26.5 26 29.5 25.8 31.6 24.2"
                stroke={collarColor}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle
                cx="30.2"
                cy="26.4"
                r="1.9"
                fill="#ffd84d"
                stroke={outlineColor}
                strokeWidth="1.2"
              />

              {/* Front legs */}
              <g className="pet-leg-front">
                <rect
                  x="25.5"
                  y="34.5"
                  width="4.4"
                  height="7"
                  rx="2.2"
                  fill={coatFill}
                  stroke={outlineColor}
                  strokeWidth="2"
                />
              </g>

              {/* Head + perky ears */}
              <g className="pet-head">
                {/* Left ear */}
                <path
                  d="M20.5 14L18.4 6.6C18.1 5.6 19.3 4.9 20.1 5.5L25.5 10.2"
                  fill={patchFill}
                  stroke={outlineColor}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M20.5 12L19.6 8L23.2 10.8"
                  fill={earInner}
                />

                {/* Right ear */}
                <path
                  d="M31 10.4L36 5.5C36.8 4.8 38 5.6 37.7 6.6L35.7 14"
                  fill={patchFill}
                  stroke={outlineColor}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M32.4 11L35.9 8L35 12"
                  fill={earInner}
                />

                {/* Round face */}
                <rect
                  x="18.2"
                  y="10.2"
                  width="20.6"
                  height="16.2"
                  rx="8.1"
                  fill={coatFill}
                  stroke={outlineColor}
                  strokeWidth="2.1"
                />

                {/* Cute forehead mark */}
                <path
                  d="M24.2 10.8C26.5 10.2 30 10.4 32.4 11.4C31.2 13.4 26.2 13.6 24.2 10.8Z"
                  fill={patchFill}
                />

                {/* Mischievous little shadow horns during Light -> Dark demon takeover */}
                {demonHorns && (
                  <g>
                    <path
                      d="M23.2 10.5C21.6 7.1 22.4 4.2 24.1 3.1C24.2 5.4 25.1 7.8 26.2 9.8Z"
                      fill="#ef4444"
                      stroke={outlineColor}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M33.8 10.5C35.4 7.1 34.6 4.2 32.9 3.1C32.8 5.4 31.9 7.8 30.8 9.8Z"
                      fill="#ef4444"
                      stroke={outlineColor}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </g>
                )}

                {/* Rosy cheeks */}
                <ellipse cx="22.8" cy="21" rx="2.1" ry="1.2" fill={blushColor} opacity="0.7" />
                <ellipse cx="35.3" cy="21" rx="2.1" ry="1.2" fill={blushColor} opacity="0.7" />

                {/* Eyes: glowing mischief eyes in dark celebration, happy arcs in light, closed when napping */}
                {isCelebrating && isDark ? (
                  <>
                    <path
                      d="M23.2 16.9L26.5 18.4L23.5 19.3"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M34.8 16.9L31.5 18.4L34.5 19.3"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                ) : isCelebrating ? (
                  <>
                    <path
                      d="M23.5 18.2C24.2 16.9 25.8 16.9 26.5 18.2"
                      stroke={outlineColor}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M31.5 18.2C32.2 16.9 33.8 16.9 34.5 18.2"
                      stroke={outlineColor}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </>
                ) : isNapping ? (
                  <>
                    <path
                      d="M23.5 18.3H26.4"
                      stroke={outlineColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M31.5 18.3H34.4"
                      stroke={outlineColor}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <g className="pet-eyes">
                    <circle cx="25" cy="18" r="1.75" fill={outlineColor} />
                    <circle cx="25.5" cy="17.3" r="0.6" fill="#ffffff" />
                    <circle cx="33" cy="18" r="1.75" fill={outlineColor} />
                    <circle cx="33.5" cy="17.3" r="0.6" fill="#ffffff" />
                  </g>
                )}

                {/* Tiny nose + smile */}
                <ellipse cx="29.3" cy="20.4" rx="1.45" ry="1" fill={outlineColor} />
                <path
                  d="M27.6 22C28.3 22.8 29.1 22.6 29.3 21.7C29.5 22.6 30.3 22.8 31 22"
                  stroke={outlineColor}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
