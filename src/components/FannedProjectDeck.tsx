"use client";

import { useState } from "react";
import type { ProjectCardItem } from "@/data/portfolio";
import { playClickSound } from "@/utils/sound";

interface FannedProjectDeckProps {
  projects: ProjectCardItem[];
  selectedId: string;
  soundEnabled: boolean;
  onInspectProject: (project: ProjectCardItem) => void;
}

const FAN_ANGLES = [-11, -6.5, -2, 2.5, 6.5, 11];
const FAN_Y_OFFSETS = [18, 6, 0, 2, 8, 20];

function CardArtwork({
  type,
  accent,
  fg,
}: {
  type: ProjectCardItem["theme"]["visualType"];
  accent: string;
  fg: string;
}) {
  if (type === "graph") {
    return (
      <svg viewBox="0 0 180 120" aria-hidden="true" className="h-28 w-full">
        <line x1="34" y1="30" x2="90" y2="24" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="90" y1="24" x2="146" y2="44" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="34" y1="30" x2="64" y2="86" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="90" y1="24" x2="112" y2="88" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="64" y1="86" x2="112" y2="88" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="34" cy="30" r="8" fill={accent} />
        <circle cx="90" cy="24" r="11" fill={fg} />
        <circle cx="146" cy="44" r="7" fill={accent} fillOpacity="0.8" />
        <circle cx="64" cy="86" r="9" fill={fg} fillOpacity="0.88" />
        <circle cx="112" cy="88" r="8" fill={accent} />
      </svg>
    );
  }

  if (type === "network") {
    return (
      <div className="my-2 space-y-1.5 rounded-xl border border-[#2563eb]/15 bg-white/95 p-2.5 font-[family-name:var(--font-mono)] text-[10px] text-[#0f172a] shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[#2563eb]">CHECK_VLAN</span>
          <span className="rounded bg-[#dcfce7] px-1.5 py-0.5 text-[9px] font-semibold text-[#166534]">
            PASS
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#2563eb]">SUBNET_GW</span>
          <span className="rounded bg-[#dcfce7] px-1.5 py-0.5 text-[9px] font-semibold text-[#166534]">
            33 RULES
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#2563eb]">HITL_SIGN</span>
          <span className="rounded bg-[#eff6ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#1d4ed8]">
            AUDIT
          </span>
        </div>
      </div>
    );
  }

  if (type === "qr") {
    return (
      <svg viewBox="0 0 180 120" aria-hidden="true" className="h-28 w-full">
        <circle cx="90" cy="60" r="46" fill="none" stroke={fg} strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="90" cy="60" r="30" fill="none" stroke={fg} strokeOpacity="0.28" strokeWidth="1.5" />
        <rect x="66" y="36" width="16" height="16" rx="3" fill={fg} />
        <rect x="98" y="36" width="16" height="16" rx="3" fill={fg} />
        <rect x="66" y="68" width="16" height="16" rx="3" fill={fg} />
        <rect x="86" y="56" width="9" height="9" rx="2" fill={fg} />
        <rect x="100" y="68" width="14" height="14" rx="3" fill={fg} fillOpacity="0.55" />
      </svg>
    );
  }

  if (type === "map") {
    return (
      <svg viewBox="0 0 180 120" aria-hidden="true" className="h-28 w-full">
        <path d="M10 92 Q 55 30, 105 70 T 170 30" fill="none" stroke="rgba(20,20,15,0.28)" strokeWidth="2" />
        <path d="M15 45 Q 75 95, 130 35 T 175 78" fill="none" stroke="rgba(20,20,15,0.18)" strokeWidth="1.5" />
        <circle cx="62" cy="54" r="16" fill="rgba(255,255,255,0.55)" />
        <circle cx="62" cy="54" r="6" fill="#14140f" />
        <circle cx="124" cy="48" r="11" fill="rgba(255,255,255,0.55)" />
        <circle cx="124" cy="48" r="5" fill="#14140f" />
      </svg>
    );
  }

  if (type === "vision") {
    return (
      <div className="my-2 flex items-center justify-between gap-2">
        <svg viewBox="0 0 90 90" aria-hidden="true" className="h-24 w-24 shrink-0">
          <circle cx="45" cy="45" r="36" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="6" />
          <circle
            cx="45"
            cy="45"
            r="36"
            fill="none"
            stroke="#ffd84d"
            strokeWidth="6"
            strokeDasharray="164 226"
            strokeLinecap="round"
            transform="rotate(-90 45 45)"
          />
          <text x="45" y="49" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            0.70
          </text>
        </svg>
        <div className="space-y-1.5 font-[family-name:var(--font-mono)] text-[10px] text-white/95">
          <div className="rounded bg-white/15 px-2 py-1">ConvNeXt</div>
          <div className="rounded bg-white/15 px-2 py-1">Swin + RAG</div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-2 space-y-2 rounded-xl bg-black/25 p-3 font-[family-name:var(--font-mono)] text-[10px] text-white">
      <div className="flex justify-between">
        <span>VARIANCE CAP</span>
        <span className="font-bold text-[#86efac]">&lt;= 5.0%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-4/5 rounded-full bg-[#86efac]" />
      </div>
      <div className="flex justify-between text-white/80">
        <span>PYTEST SUITE</span>
        <span>32 / 32 PASS</span>
      </div>
    </div>
  );
}

export function FannedProjectDeck({
  projects,
  selectedId,
  soundEnabled,
  onInspectProject,
}: FannedProjectDeckProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* Desktop Overlapping Fanned Showcase Cards (Opens Case Study Modal Directly) */}
      <div className="relative mx-auto hidden max-w-5xl items-center justify-center py-10 lg:flex">
        <div
          aria-hidden="true"
          className="bubble-float-a pointer-events-none absolute -top-2 left-10 z-30 rounded-full bg-[#2563eb] px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-white shadow-lg"
        >
          @Cisco · AI Intern
          <span className="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 bg-[#2563eb]" />
        </div>

        <div
          aria-hidden="true"
          className="bubble-float-b pointer-events-none absolute top-1 right-10 z-30 rounded-full bg-[#2e9e6b] px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-white shadow-lg"
        >
          @LeetCode · 72d Streak
          <span className="absolute right-6 -bottom-1.5 h-3 w-3 rotate-45 bg-[#2e9e6b]" />
        </div>

        <div className="flex items-center justify-center">
          {projects.map((project, idx) => {
            const isSelected = project.id === selectedId;
            const isHovered = hoveredIndex === idx;
            const baseAngle = FAN_ANGLES[idx] ?? 0;
            const baseY = FAN_Y_OFFSETS[idx] ?? 0;

            let pushX = 0;
            if (hoveredIndex !== null && idx !== hoveredIndex) {
              pushX = idx < hoveredIndex ? -18 : 18;
            }

            const transform = isHovered
              ? `translate(${pushX}px, -30px) rotate(0deg) scale(1.08)`
              : isSelected
                ? `translate(${pushX}px, ${baseY - 12}px) rotate(${baseAngle * 0.4}deg) scale(1.02)`
                : `translate(${pushX}px, ${baseY}px) rotate(${baseAngle}deg) scale(1)`;

            const zIndex = isHovered ? 40 : isSelected ? 25 : 10 + idx;

            return (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  playClickSound(soundEnabled, 520 + idx * 40);
                  onInspectProject(project);
                }}
                aria-label={`Open architecture case study for ${project.name}`}
                style={{
                  background: project.theme.bg,
                  color: project.theme.fg,
                  transform,
                  zIndex,
                  marginLeft: idx === 0 ? "0px" : "-36px",
                }}
                className="group relative flex h-[270px] w-[212px] shrink-0 flex-col justify-between rounded-[22px] border-2 border-[#14140f] p-5 text-left shadow-[0_20px_42px_rgba(20,20,15,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span
                  className="w-fit rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.22)",
                    color: project.theme.fg,
                  }}
                >
                  {project.tag}
                </span>

                <CardArtwork
                  type={project.theme.visualType}
                  accent={project.theme.accent}
                  fg={project.theme.fg}
                />

                <div>
                  <h3 className="text-lg font-bold leading-tight">
                    {project.name}
                  </h3>
                  <p
                    className="mt-1 font-[family-name:var(--font-mono)] text-[10px] font-medium"
                    style={{ color: project.theme.muted }}
                  >
                    {project.badgeText}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tablet / Mobile Horizontal Scroll-Snap Deck */}
      <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:hidden">
        {projects.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            onClick={() => {
              playClickSound(soundEnabled, 520 + idx * 40);
              onInspectProject(project);
            }}
            style={{
              background: project.theme.bg,
              color: project.theme.fg,
            }}
            className="flex h-[246px] w-[216px] shrink-0 snap-center flex-col justify-between rounded-[22px] border-2 border-[#14140f] p-5 text-left shadow-md"
          >
            <span
              className="w-fit rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider"
              style={{ backgroundColor: "rgba(255,255,255,0.22)" }}
            >
              {project.tag}
            </span>
            <CardArtwork
              type={project.theme.visualType}
              accent={project.theme.accent}
              fg={project.theme.fg}
            />
            <div>
              <h3 className="text-lg font-bold">{project.name}</h3>
              <p
                className="mt-1 font-[family-name:var(--font-mono)] text-[10px]"
                style={{ color: project.theme.muted }}
              >
                {project.badgeText}
              </p>
            </div>
          </button>
        ))}
      </div>

      <p className="mt-1 text-center font-[family-name:var(--font-hand)] text-lg text-[var(--text-secondary)]">
        click any card above to open its system dossier ^
      </p>
    </div>
  );
}
