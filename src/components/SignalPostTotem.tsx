"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Moon,
  Pause,
  Play,
  Sun,
  Volume2,
} from "lucide-react";
import {
  toggleColorSchemeWithRipple,
  useThemeMode,
} from "@/components/ThemeToggle";
import { PROFILE } from "@/data/portfolio";
import { playClickSound } from "@/utils/sound";

type OpenDock = "socials" | "clock" | "audio" | null;
type SocialTab = "github" | "x" | "linkedin" | "email";
type FaceMood = "track" | "happy" | "dizzy";

interface SignalPostTotemProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function SignalPostTotem({
  soundEnabled,
  onToggleSound,
}: SignalPostTotemProps) {
  const theme = useThemeMode();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);

  const [openDock, setOpenDock] = useState<OpenDock>(null);
  const [socialTab, setSocialTab] = useState<SocialTab>("github");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [faceMood, setFaceMood] = useState<FaceMood>("track");
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [nowDate, setNowDate] = useState<Date | null>(null);
  const [synthPlaying, setSynthPlaying] = useState(false);
  const [blueprintPhase, setBlueprintPhase] = useState<"wire" | "fade" | "done">("wire");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);

  // Blueprint CAD wireframe reveal on mount (skipped under reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      queueMicrotask(() => setBlueprintPhase("done"));
      return;
    }
    const t1 = window.setTimeout(() => setBlueprintPhase("fade"), 950);
    const t2 = window.setTimeout(() => setBlueprintPhase("done"), 1550);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Live Mumbai IST clock updates
  useEffect(() => {
    queueMicrotask(() => setNowDate(new Date()));
    const id = window.setInterval(() => setNowDate(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Eye-tracking triangle mascot follows pointer cleanly
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (e: PointerEvent) => {
      if (mq.matches || !headRef.current || faceMood !== "track") return;
      const r = headRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxPull = 3.2;
      const pull = Math.min(maxPull, dist / 45);
      setEyeOffset({
        x: (dx / dist) * pull,
        y: (dy / dist) * pull,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [faceMood]);

  // Dismiss popovers on Escape or outside click
  useEffect(() => {
    if (!openDock) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDock(null);
    };
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenDock(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [openDock]);

  // Gentle studio Web Audio arpeggio synth (opt-in only!)
  useEffect(() => {
    if (!synthPlaying) {
      if (synthTimerRef.current) window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
      return;
    }

    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = audioCtxRef.current ?? new AudioCtor();
    audioCtxRef.current = ctx;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63]; // Cmaj7 gentle loop
    let step = 0;

    const playStep = () => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
      step++;
    };

    playStep();
    synthTimerRef.current = window.setInterval(playStep, 460);
    return () => {
      if (synthTimerRef.current) window.clearInterval(synthTimerRef.current);
    };
  }, [synthPlaying]);

  const handleFaceClick = () => {
    playClickSound(soundEnabled, 640);
    setFaceMood((prev) => {
      if (prev === "track") return "happy";
      if (prev === "happy") return "dizzy";
      return "track";
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playClickSound(soundEnabled, 720);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // IST Clock computations (SSR-safe placeholder until mounted)
  const istString = nowDate
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(nowDate)
    : "--:--";
  const istSeconds = nowDate
    ? Number(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          second: "2-digit",
        }).format(nowDate)
      )
    : 0;
  const [hh, mm] = nowDate ? istString.split(":").map(Number) : [10, 10];
  const hourDeg = ((hh % 12) + mm / 60) * 30;
  const minDeg = (mm + istSeconds / 60) * 6;
  const secDeg = istSeconds * 6;

  const isWire = blueprintPhase === "wire";
  const showBlueprint = blueprintPhase !== "done";

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-[430px] w-full items-center justify-center select-none sm:min-h-[470px]"
    >
      {/* Blueprint CAD Wireframe Overlay (0 -> 1.5s construction reveal) */}
      {showBlueprint && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-30 flex items-center justify-center transition-opacity duration-500 ${
            isWire ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative h-[390px] w-[280px] rounded-2xl border border-[#2563eb]/70 bg-[#2563eb]/[0.03]">
            <span className="absolute -top-5 left-0 rounded bg-[#2563eb] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-bold text-white">
              totem.tsx · 280 × 390
            </span>
            {/* Figma-style corner handles */}
            <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#2563eb] bg-white" />
            <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#2563eb] bg-white" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#2563eb] bg-white" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#2563eb] bg-white" />
            {/* Wireframe internal skeleton guides */}
            <div className="mx-auto mt-3 h-20 w-24 border border-dashed border-[#2563eb]/65" />
            <div className="mt-4 ml-3 h-11 w-32 border border-dashed border-[#2563eb]/65" />
            <div className="mx-auto mt-4 h-20 w-20 rotate-45 border border-dashed border-[#2563eb]/65" />
            <div className="absolute right-4 bottom-8 h-44 w-16 rounded-full border border-dashed border-[#2563eb]/75" />
          </div>
        </div>
      )}

      {/* Main Physical Signal Pole Assembly */}
      <div
        className={`relative flex h-[410px] w-[300px] items-center justify-center transition-all duration-500 sm:w-[340px] ${
          isWire ? "scale-95 opacity-25 blur-[0.5px]" : "scale-100 opacity-100"
        }`}
      >
        {/* Central Striped Steel Pole */}
        <div
          aria-hidden="true"
          className="relative h-[410px] w-4 rounded-full border-2 border-[var(--ink)] bg-[repeating-linear-gradient(-45deg,var(--bg-surface),var(--bg-surface)_9px,var(--tone-yellow)_9px,var(--tone-yellow)_18px)] shadow-[3px_0_0_rgba(20,20,15,0.12)]"
        />

        {/* 1. TOP ROUNDED TRIANGLE MASCOT SIGN (Eye-tracking + clickable moods) */}
        <div
          ref={headRef}
          className="absolute -top-1 left-1/2 z-20 -translate-x-1/2"
        >
          <button
            type="button"
            onClick={handleFaceClick}
            aria-label="Interact with triangle mascot sign"
            title="Click to switch mascot mood"
            className="group relative flex h-[96px] w-[108px] items-center justify-center transition-transform duration-200 hover:-rotate-2 hover:scale-105 active:scale-95"
          >
            {/* Purple sticker accent tag */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-3 z-20 -rotate-12 rounded border border-[#14140f] bg-[#8b5cf6] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[8px] font-bold tracking-wider text-white shadow-[1px_2px_0_#14140f]"
            >
              {faceMood === "dizzy" ? "@_@" : faceMood === "happy" ? "^◡^" : "K-06"}
            </span>

            <svg
              viewBox="0 0 120 108"
              className="h-full w-full drop-shadow-[0_6px_0_rgba(20,20,15,0.18)]"
              aria-hidden="true"
            >
              <path
                d="M52 10C56 3 64 3 68 10L110 86C114 93 109 102 101 102H19C11 102 6 93 10 86L52 10Z"
                fill={theme === "dark" ? "#22252e" : "#e5e4de"}
                stroke={theme === "dark" ? "#f4f3ef" : "#14140f"}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M55 18C57.5 13 62.5 13 65 18L101 84C103 88 100 94 95 94H25C20 94 17 88 19 84L55 18Z"
                fill={theme === "dark" ? "#181a20" : "#f7f6f2"}
                stroke={theme === "dark" ? "#4a4d5c" : "#cfcec6"}
                strokeWidth="2"
              />
              {/* Cute kitty/engineer ears */}
              <path
                d="M42 48L36 33L49 42Z"
                fill={theme === "dark" ? "#f4f3ef" : "#52524c"}
              />
              <path
                d="M78 48L84 33L71 42Z"
                fill={theme === "dark" ? "#f4f3ef" : "#52524c"}
              />
              {/* Round face */}
              <circle
                cx="60"
                cy="62"
                r="19"
                fill={theme === "dark" ? "#2b2f3d" : "#ffffff"}
                stroke={theme === "dark" ? "#f4f3ef" : "#52524c"}
                strokeWidth="2.5"
              />

              {/* Interactive Eyes */}
              {faceMood === "happy" ? (
                <>
                  <path
                    d="M49 62C51 58 55 58 57 62"
                    fill="none"
                    stroke={theme === "dark" ? "#ffd84d" : "#14140f"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M63 62C65 58 69 58 71 62"
                    fill="none"
                    stroke={theme === "dark" ? "#ffd84d" : "#14140f"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </>
              ) : faceMood === "dizzy" ? (
                <>
                  <circle
                    cx="53"
                    cy="61"
                    r="4"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    strokeDasharray="6 3"
                  />
                  <circle
                    cx="67"
                    cy="61"
                    r="4"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    strokeDasharray="6 3"
                  />
                </>
              ) : (
                <>
                  <circle cx={53 + eyeOffset.x} cy={61 + eyeOffset.y} r="3.4" fill={theme === "dark" ? "#8db8ff" : "#14140f"} />
                  <circle cx={54 + eyeOffset.x} cy={59.8 + eyeOffset.y} r="1.1" fill="#ffffff" />
                  <circle cx={67 + eyeOffset.x} cy={61 + eyeOffset.y} r="3.4" fill={theme === "dark" ? "#8db8ff" : "#14140f"} />
                  <circle cx={68 + eyeOffset.x} cy={59.8 + eyeOffset.y} r="1.1" fill="#ffffff" />
                </>
              )}

              {/* Cheeks & smile */}
              <ellipse cx="47" cy="67" rx="2.4" ry="1.4" fill="#f5a9cb" />
              <ellipse cx="73" cy="67" rx="2.4" ry="1.4" fill="#f5a9cb" />
              <path
                d="M57 67Q60 70 63 67"
                fill="none"
                stroke={theme === "dark" ? "#f4f3ef" : "#52524c"}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* 2. LEFT-POINTING BLUE "SOCIALS" STREET SIGN */}
        <div
          className={`absolute top-[112px] right-[calc(50%+2px)] ${
            openDock === "socials" ? "z-50" : "z-20"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled, 580);
              setOpenDock((cur) => (cur === "socials" ? null : "socials"));
            }}
            aria-expanded={openDock === "socials"}
            aria-label="Open interactive socials card stack"
            className="totem-sign group relative flex h-12 items-center pr-4 pl-6 font-[family-name:var(--font-display)] text-sm font-bold text-white transition-all duration-200 hover:-translate-x-1 hover:-rotate-2 active:scale-95"
          >
            <svg
              viewBox="0 0 154 50"
              className="absolute inset-0 h-full w-full drop-shadow-[0_4px_0_rgba(20,20,15,0.22)]"
              aria-hidden="true"
            >
              <path
                d="M28 4H146C149 4 151 6 151 9V41C151 44 149 46 146 46H28L6 25L28 4Z"
                fill="#0284c7"
                stroke="#ffffff"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            </svg>
            <span className="relative z-10 flex items-center gap-1.5 tracking-tight">
              <span className="text-[#ffd84d]">✦</span>
              <span>Socials</span>
            </span>
          </button>

          {/* Stacked Interactive Socials Card Dock Popover */}
          {openDock === "socials" && (
            <div
              role="dialog"
              aria-label="Quick social links"
              className="totem-popover absolute top-14 -left-4 z-50 w-[264px] origin-top-left rounded-2xl border-2 border-[var(--ink)] bg-[#14140f] p-3 text-[#f4f3ef] shadow-[6px_8px_0_rgba(20,20,15,0.28)] sm:-left-16"
            >
              {/* Tab row matching reference social switcher */}
              <div className="mb-2.5 flex items-center justify-between gap-1 rounded-xl bg-white/10 p-1">
                {(
                  [
                    { id: "github", icon: Github, label: "GitHub" },
                    { id: "x", icon: ExternalLink, label: "X" },
                    { id: "linkedin", icon: Linkedin, label: "LinkedIn" },
                    { id: "email", icon: Mail, label: "Email" },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = socialTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled, 600);
                        setSocialTab(tab.id);
                      }}
                      aria-label={tab.label}
                      className={`flex flex-1 items-center justify-center rounded-lg py-1.5 text-xs transition-colors ${
                        active
                          ? "bg-white text-[#14140f] shadow-xs"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              {socialTab === "github" && (
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/15 bg-white/5 p-3 transition-colors hover:border-[#38bdf8]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#38bdf8]">
                      github.com/Krishnaraj-06
                    </span>
                    <ExternalLink className="h-3 w-3 text-white/60" />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold">
                    12 Active Repos · MIT · CI Verified
                  </div>
                  <div className="mt-0.5 text-[11px] text-white/65">
                    AgentGraph-SE, NetSage AI, AttendIQ, UdaanOps
                  </div>
                </a>
              )}

              {socialTab === "x" && (
                <a
                  href={PROFILE.links.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/15 bg-white/5 p-3 transition-colors hover:border-[#ffd84d]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#ffd84d]">
                      @codee_99
                    </span>
                    <ExternalLink className="h-3 w-3 text-white/60" />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold">
                    Krishnaraj Singh · SDE &amp; AI Systems
                  </div>
                  <div className="mt-0.5 text-[11px] text-white/65">
                    Building backends, graphs &amp; crisp interfaces.
                  </div>
                </a>
              )}

              {socialTab === "linkedin" && (
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/15 bg-white/5 p-3 transition-colors hover:border-[#8db8ff]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#8db8ff]">
                      in/krishnarajsingh06
                    </span>
                    <ExternalLink className="h-3 w-3 text-white/60" />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold">
                    Former AI Intern @ Cisco · B.E. &rsquo;27
                  </div>
                  <div className="mt-0.5 text-[11px] text-white/65">
                    AWS Cloud Architecting &amp; Foundations Certified
                  </div>
                </a>
              )}

              {socialTab === "email" && (
                <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                  <div className="font-[family-name:var(--font-mono)] text-[11px] text-white/70">
                    To: {PROFILE.email}
                  </div>
                  <div className="mt-1 text-xs font-semibold">
                    Say hello or discuss an SDE role
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-bold transition-colors ${
                      copiedEmail
                        ? "bg-[#0284c7] text-white"
                        : "bg-[#ffd84d] text-[#14140f] hover:bg-[#ffe066]"
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy email
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3. YELLOW DIAMOND "WORK AHEAD" CONSTRUCTION SIGN */}
        <div className="absolute top-[188px] left-1/2 z-20 -translate-x-1/2">
          <a
            href="#work"
            onClick={() => playClickSound(soundEnabled, 540)}
            className="group relative flex flex-col items-center transition-transform duration-200 hover:scale-105 active:scale-95"
            aria-label="Work ahead — jump to selected projects"
          >
            <div className="flex h-[74px] w-[74px] rotate-45 items-center justify-center rounded-xl border-[3px] border-[#14140f] bg-[#facc15] shadow-[4px_4px_0_rgba(20,20,15,0.2)] transition-transform group-hover:rotate-[42deg]">
              <div className="-rotate-45 flex flex-col items-center justify-center text-[#14140f]">
                <span className="font-[family-name:var(--font-pixel)] text-lg leading-none font-bold">
                  &lt;/&gt;
                </span>
                <span className="mt-0.5 font-[family-name:var(--font-mono)] text-[8px] font-bold tracking-wider uppercase">
                  6 APPS
                </span>
              </div>
            </div>
            <span className="mt-2 rounded-md border-2 border-[#14140f] bg-[#facc15] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-extrabold tracking-wider text-[#14140f] uppercase shadow-[2px_3px_0_#14140f]">
              WORK AHEAD
            </span>
          </a>
        </div>

        {/* 4. RIGHT-MOUNTED 3-LENS TELEMETRY TRAFFIC LIGHT */}
        <div
          className={`absolute top-[132px] left-[calc(50%+18px)] ${
            openDock === "clock" || openDock === "audio" ? "z-50" : "z-20"
          }`}
        >
          <div className="relative flex flex-col gap-2.5 rounded-[28px] border-[3px] border-[#14140f] bg-[#7c3aed] p-2.5 shadow-[5px_7px_0_rgba(20,20,15,0.24)]">
            {/* Connector bracket arm to central pole */}
            <div
              aria-hidden="true"
              className="absolute top-8 -left-6 h-2 w-6 border-y-2 border-[#14140f] bg-[#a78bfa]"
            />

            {/* LENS 1: LIVE IST DIGITAL CLOCK -> CLICK OPENS ANALOG + WEATHER POPOVER */}
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled, 620);
                setOpenDock((cur) => (cur === "clock" ? null : "clock"));
              }}
              aria-expanded={openDock === "clock"}
              aria-label="Toggle live Mumbai IST analog clock card"
              className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-[#14140f] bg-[#18122b] text-white shadow-inner transition-transform hover:scale-105 active:scale-95"
            >
              <span className="font-[family-name:var(--font-mono)] text-[12px] font-bold tracking-tight text-[#f8fafc]">
                {istString}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[8px] uppercase text-[#c4b5fd]">
                IST
              </span>
            </button>

            {/* LENS 2: SYMBIOTE THEME ORB -> CLICKS DIRECTLY FROM THIS ORB! */}
            <button
              type="button"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = e.clientX > 0 ? e.clientX : r.left + r.width / 2;
                const y = e.clientY > 0 ? e.clientY : r.top + r.height / 2;
                toggleColorSchemeWithRipple({ x, y });
              }}
              aria-label={
                theme === "dark"
                  ? "Banish symbiote back to Light mode"
                  : "Trigger Symbiote Dark mode takeover"
              }
              title="Trigger Symbiote Theme Transition"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#14140f] bg-[#18122b] text-white shadow-inner transition-transform hover:scale-105 hover:rotate-12 active:scale-95"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-[#ffd84d]" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5 text-[#c4b5fd]" aria-hidden="true" />
              )}
            </button>

            {/* LENS 3: AUDIO / STUDIO SYNTH WAVEFORM -> CLICK OPENS MINI AUDIO DECK */}
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled, 560);
                setOpenDock((cur) => (cur === "audio" ? null : "audio"));
              }}
              aria-expanded={openDock === "audio"}
              aria-label="Open interactive studio sound deck"
              className="flex h-14 w-14 items-center justify-center gap-0.5 rounded-full border-2 border-[#14140f] bg-[#18122b] text-white shadow-inner transition-transform hover:scale-105 active:scale-95"
            >
              {[10, 18, 13, 20, 11].map((h, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className={`w-1 rounded-full bg-[#c4b5fd] ${
                    synthPlaying ? "totem-eq-bar" : ""
                  }`}
                  style={{
                    height: `${h}px`,
                    animationDelay: `${idx * 90}ms`,
                  }}
                />
              ))}
            </button>
          </div>

          {/* POPOVER A: LIVE MUMBAI ANALOG CLOCK CARD */}
          {openDock === "clock" && (
            <div
              role="dialog"
              aria-label="Mumbai local time"
              className="totem-popover absolute -top-6 right-[86px] z-40 flex w-[235px] origin-right items-center gap-3 rounded-2xl border-2 border-[var(--ink)] bg-[#14140f] p-3 text-[#f4f3ef] shadow-[6px_8px_0_rgba(20,20,15,0.28)]"
            >
              <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
                <circle cx="32" cy="32" r="29" fill="#1e2230" stroke="#475569" strokeWidth="2" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="32"
                    y1="7"
                    x2="32"
                    y2="10"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    transform={`rotate(${deg} 32 32)`}
                  />
                ))}
                {/* Hour hand */}
                <line
                  x1="32"
                  y1="32"
                  x2="32"
                  y2="18"
                  stroke="#f8fafc"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  transform={`rotate(${hourDeg} 32 32)`}
                />
                {/* Minute hand */}
                <line
                  x1="32"
                  y1="32"
                  x2="32"
                  y2="12"
                  stroke="#8db8ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  transform={`rotate(${minDeg} 32 32)`}
                />
                {/* Second hand */}
                <line
                  x1="32"
                  y1="36"
                  x2="32"
                  y2="10"
                  stroke="#ffd84d"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  transform={`rotate(${secDeg} 32 32)`}
                />
                <circle cx="32" cy="32" r="2.5" fill="#ffd84d" />
              </svg>
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xs font-bold text-white">
                  {istString} IST
                </div>
                <div className="mt-0.5 text-[11px] text-white/75">
                  Mumbai, India
                </div>
                <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] text-[#cdeb6a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#cdeb6a]" />
                  Available · 2027 SDE
                </div>
              </div>
            </div>
          )}

          {/* POPOVER B: STUDIO AUDIO / SYNTH DECK */}
          {openDock === "audio" && (
            <div
              role="dialog"
              aria-label="Studio audio deck"
              className="totem-popover absolute bottom-0 right-[86px] z-40 w-[236px] origin-bottom-right rounded-2xl border-2 border-[var(--ink)] bg-[#14140f] p-3.5 text-[#f4f3ef] shadow-[6px_8px_0_rgba(20,20,15,0.28)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#c4b5fd]">
                  STUDIO SYNTH
                </span>
                <Volume2 className="h-3.5 w-3.5 text-[#ffd84d]" aria-hidden="true" />
              </div>
              <div className="mt-1.5 text-sm font-bold">Focus Loop · Cmaj7</div>
              <div className="text-[11px] text-white/65">
                Procedural Web Audio synth
              </div>

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSynthPlaying((p) => !p)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ffd84d] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#14140f] transition-colors hover:bg-[#ffe066]"
                >
                  {synthPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="rounded-xl border border-white/20 px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-white/85 transition-colors hover:border-white"
                >
                  {soundEnabled ? "SFX On" : "SFX Off"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
