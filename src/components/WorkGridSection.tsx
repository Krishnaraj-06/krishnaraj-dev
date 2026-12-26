"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCardItem } from "@/data/portfolio";

interface WorkGridSectionProps {
  projects: ProjectCardItem[];
  onOpenProject: (project: ProjectCardItem) => void;
}

function WorkCardVisual({ project }: { project: ProjectCardItem }) {
  const t = project.theme.visualType;
  if (t === "graph") {
    return (
      <svg viewBox="0 0 320 200" aria-hidden="true" className="h-full w-full">
        <rect width="320" height="200" fill="#1e3a8a" />
        <g stroke="#93c5fd" strokeOpacity="0.4" strokeWidth="2">
          <line x1="75" y1="68" x2="160" y2="52" />
          <line x1="160" y1="52" x2="245" y2="85" />
          <line x1="75" y1="68" x2="122" y2="145" />
          <line x1="160" y1="52" x2="195" y2="148" />
          <line x1="122" y1="145" x2="245" y2="85" />
        </g>
        <circle cx="75" cy="68" r="4.5" fill="#ffd84d" className="work-packet-a" />
        <circle cx="160" cy="52" r="4.5" fill="#cdeb6a" className="work-packet-b" />
        <circle cx="75" cy="68" r="14" fill="#8db8ff" className="work-pulse-node" />
        <circle
          cx="160"
          cy="52"
          r="20"
          fill="#ffd84d"
          className="work-pulse-node"
          style={{ animationDelay: "0.35s" }}
        />
        <circle
          cx="245"
          cy="85"
          r="15"
          fill="#cdeb6a"
          className="work-pulse-node"
          style={{ animationDelay: "0.7s" }}
        />
        <circle cx="122" cy="145" r="13" fill="#ffffff" />
        <circle cx="195" cy="148" r="16" fill="#8db8ff" />
        <g fontSize="8" fontWeight="700" fill="#14140f" textAnchor="middle">
          <text x="160" y="55">PG</text>
          <text x="245" y="88">N4J</text>
          <text x="75" y="71">API</text>
        </g>
      </svg>
    );
  }
  if (t === "network") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#ffd84d] p-6">
        <div className="w-full max-w-[260px] rounded-2xl border-2 border-[#14140f] bg-white p-4 font-[family-name:var(--font-mono)] text-xs text-[#14140f] shadow-[4px_5px_0_#14140f] transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between font-bold">
            <span className="flex items-center gap-1.5">
              <span>NETSAGE // CLI</span>
              <span className="work-cli-cursor inline-block h-3 w-1.5 bg-[#14140f]" />
            </span>
            <span className="rounded-full bg-[#cdeb6a] px-2 py-0.5 text-[10px] text-[#14140f]">
              33/33 PASS
            </span>
          </div>
          <div className="mt-2.5 space-y-1.5 text-[11px] text-[#4a4a43]">
            <div className="flex justify-between">
              <span>[VLAN] trunk mismatch</span>
              <span className="font-bold text-[#16a34a]">0 err</span>
            </div>
            <div className="flex justify-between">
              <span>[DHCP] pool exhaustion</span>
              <span className="font-bold text-[#16a34a]">OK</span>
            </div>
            <div className="flex justify-between">
              <span>[LPM] default route</span>
              <span className="font-bold text-[#16a34a]">OK</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (t === "qr") {
    return (
      <svg viewBox="0 0 320 200" aria-hidden="true" className="h-full w-full">
        <rect width="320" height="200" fill="#cdeb6a" />
        <circle cx="160" cy="100" r="74" fill="none" stroke="#14140f" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="160" cy="100" r="48" fill="none" stroke="#14140f" strokeOpacity="0.35" strokeWidth="2" />
        <g className="work-radar-sweep">
          <path d="M160 100 L160 26 A74 74 0 0 1 224 63 Z" fill="#14140f" fillOpacity="0.14" />
          <line x1="160" y1="100" x2="160" y2="26" stroke="#14140f" strokeWidth="2" strokeOpacity="0.55" />
        </g>
        <rect x="122" y="62" width="26" height="26" rx="5" fill="#14140f" />
        <rect x="172" y="62" width="26" height="26" rx="5" fill="#14140f" />
        <rect x="122" y="112" width="26" height="26" rx="5" fill="#14140f" />
        <rect x="155" y="95" width="12" height="12" rx="3" fill="#14140f" className="work-pulse-node" />
        <rect x="174" y="114" width="22" height="22" rx="4" fill="#14140f" fillOpacity="0.5" />
      </svg>
    );
  }
  if (t === "map") {
    return (
      <svg viewBox="0 0 320 200" aria-hidden="true" className="h-full w-full">
        <rect width="320" height="200" fill="#f5a9cb" />
        <path d="M10 150 Q 95 45, 175 112 T 310 48" fill="none" stroke="#14140f" strokeOpacity="0.25" strokeWidth="3" />
        <path d="M15 70 Q 130 165, 220 55 T 310 135" fill="none" stroke="#14140f" strokeOpacity="0.18" strokeWidth="2" />
        <circle cx="105" cy="94" r="24" fill="none" stroke="#ffffff" strokeWidth="2" className="work-map-ripple" />
        <circle cx="105" cy="94" r="22" fill="#ffffff" fillOpacity="0.72" />
        <circle cx="105" cy="94" r="9" fill="#14140f" />
        <circle
          cx="215"
          cy="82"
          r="18"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          className="work-map-ripple"
          style={{ animationDelay: "1.1s" }}
        />
        <circle cx="215" cy="82" r="18" fill="#ffffff" fillOpacity="0.72" />
        <circle cx="215" cy="82" r="7" fill="#14140f" />
      </svg>
    );
  }
  if (t === "vision") {
    return (
      <div className="flex h-full w-full items-center justify-center gap-5 bg-[#bfaef5] p-6">
        <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-[#14140f] bg-white font-[family-name:var(--font-pixel)] text-2xl font-bold text-[#14140f] shadow-[3px_4px_0_#14140f]">
          <div
            aria-hidden="true"
            className="work-vision-scan pointer-events-none absolute inset-x-0 h-3 bg-gradient-to-b from-transparent via-[#2563eb]/35 to-transparent"
          />
          <span className="relative">0.70</span>
        </div>
        <div className="space-y-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#14140f]">
          <div className="rounded-lg border border-[#14140f] bg-white px-3 py-1 shadow-[2px_2px_0_#14140f]">
            ConvNeXt + Swin
          </div>
          <div className="rounded-lg border border-[#14140f] bg-[#ffd84d] px-3 py-1 shadow-[2px_2px_0_#14140f]">
            FAISS RAG · 21
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#ff7a45] p-6">
      <div className="w-full max-w-[260px] rounded-2xl border-2 border-[#14140f] bg-white p-4 font-[family-name:var(--font-mono)] text-xs text-[#14140f] shadow-[4px_5px_0_#14140f]">
        <div className="flex justify-between font-bold">
          <span>SPEND GUARD</span>
          <span>&lt;= 5.0%</span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#e9e7df]">
          <div className="work-guard-meter h-full w-full rounded-full bg-[#16a34a]" />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#4a4a43]">
          <span>32/32 pytest cases green</span>
          <span className="h-2 w-2 rounded-full bg-[#16a34a] stack-glyph-pulse" />
        </div>
      </div>
    </div>
  );
}

function WorkCard({
  project,
  isFocused,
  onHover,
  onOpen,
}: {
  project: ProjectCardItem;
  isFocused: boolean;
  onHover: (id: string | null) => void;
  onOpen: (p: ProjectCardItem) => void;
}) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  const tiltX = coords.active ? ((50 - coords.y) / 50) * 3.5 : 0;
  const tiltY = coords.active ? ((coords.x - 50) / 50) * 4.5 : 0;

  return (
    <article
      id={`work-card-${project.id}`}
      onPointerEnter={() => onHover(project.id)}
      onPointerLeave={() => onHover(null)}
      style={{
        transform: coords.active
          ? `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(
              2
            )}deg) translateY(-4px)`
          : undefined,
      }}
      className={`work-card flex h-full flex-col rounded-[26px] border bg-[var(--bg-surface)] p-2.5 shadow-[0_8px_24px_rgba(20,20,15,0.05)] ${
        isFocused
          ? "border-[var(--ink)] shadow-[0_14px_34px_rgba(20,20,15,0.1)]"
          : "border-[var(--border-subtle)]"
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="flex h-full w-full flex-col text-left lg:cursor-none"
      >
        <div
          onPointerMove={onMove}
          onPointerLeave={() => setCoords((c) => ({ ...c, active: false }))}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-black/10"
        >
          <WorkCardVisual project={project} />

          {/* Floating Category & Year Pills */}
          <span className="absolute top-2.5 left-2.5 rounded-full bg-white/92 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[#14140f] shadow-xs">
            {project.tag}
          </span>
          <span className="absolute top-2.5 right-2.5 rounded-full bg-[#14140f]/85 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-white">
            {project.year}
          </span>

          {/* Cursor-following bubble ("Open it ->") */}
          <span
            aria-hidden="true"
            style={{
              left: `${coords.x}%`,
              top: `${coords.y}%`,
              backgroundColor: project.tone,
              transform: `translate(-50%, -50%) scale(${coords.active ? 1 : 0})`,
            }}
            className="pointer-events-none absolute z-10 hidden rounded-full border-2 border-[#14140f] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#14140f] shadow-[2px_3px_0_#14140f] transition-transform duration-200 lg:inline-flex lg:items-center lg:gap-1"
          >
            Open it <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex flex-1 items-end justify-between gap-3 px-2.5 pt-3.5 pb-1.5">
          <div className="min-w-0 self-start">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                {project.name}
              </h3>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--text-muted)]">
                {project.badgeText}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.purpose}
            </p>
          </div>

          <span
            aria-hidden="true"
            style={{
              backgroundColor: coords.active ? project.tone : "var(--bg-elevated)",
            }}
            className="work-arrow inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#14140f]"
          >
            <ArrowUpRight className="h-4 w-4 text-[var(--text-primary)]" />
          </span>
        </div>
      </button>
    </article>
  );
}

export function WorkGridSection({ projects, onOpenProject }: WorkGridSectionProps) {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? "");

  return (
    <div className="flex items-start gap-8">
      <div className="grid flex-1 gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <WorkCard
            key={p.id}
            project={p}
            isFocused={activeId === p.id}
            onHover={(id) => {
              if (id) setActiveId(id);
            }}
            onOpen={onOpenProject}
          />
        ))}
      </div>

      {/* Sticky Right-Side Quick-Jump Index Rail (matching reference Projects rail) */}
      <aside
        aria-label="Projects quick index"
        className="sticky top-24 hidden w-[210px] shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 shadow-[0_8px_24px_rgba(20,20,15,0.04)] xl:block"
      >
        <div className="mb-2.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          INDEX · {projects.length} SYSTEMS
        </div>
        <ul className="space-y-1">
          {projects.map((p, idx) => {
            const active = activeId === p.id;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(p.id)}
                  onClick={() => {
                    setActiveId(p.id);
                    onOpenProject(p);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                    active
                      ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full border border-[#14140f]/40"
                      style={{ backgroundColor: p.tone }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{p.name}</span>
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}
