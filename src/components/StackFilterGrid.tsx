"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import {
  ALL_SKILLS,
  SKILL_GROUPS,
  type SkillGroup,
  type SkillItem,
} from "@/data/portfolio";
import { playClickSound } from "@/utils/sound";

const CATEGORY_TONES: Record<SkillItem["category"], string> = {
  backend: "#8db8ff",
  data: "#cdeb6a",
  ai: "#bfaef5",
  infra: "#ffd84d",
};

const CATEGORY_LABELS: Record<SkillItem["category"], string> = {
  backend: "Backend & Runtime",
  data: "Data & Vector",
  ai: "AI & Guardrails",
  infra: "Cloud & CI",
};

function CategoryGlyph({
  category,
  tone,
}: {
  category: SkillItem["category"];
  tone: string;
}) {
  if (category === "backend") {
    return (
      <svg
        viewBox="0 0 28 28"
        className="h-7 w-7 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="3"
          width="24"
          height="22"
          rx="6"
          fill={tone}
          stroke="#14140f"
          strokeWidth="1.6"
        />
        <path
          d="M8 11l3 3-3 3"
          fill="none"
          stroke="#14140f"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="14"
          y1="17"
          x2="20"
          y2="17"
          stroke="#14140f"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="stack-glyph-pulse"
        />
      </svg>
    );
  }

  if (category === "data") {
    return (
      <svg
        viewBox="0 0 28 28"
        className="h-7 w-7 shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="14"
          cy="14"
          r="11"
          fill={tone}
          stroke="#14140f"
          strokeWidth="1.6"
        />
        <g className="stack-glyph-orbit">
          <circle cx="14" cy="7.5" r="2.1" fill="#14140f" />
          <circle cx="8.5" cy="18" r="2.1" fill="#14140f" />
          <circle cx="19.5" cy="18" r="2.1" fill="#14140f" />
          <path
            d="M14 7.5L8.5 18L19.5 18Z"
            fill="none"
            stroke="#14140f"
            strokeWidth="1.3"
          />
        </g>
      </svg>
    );
  }

  if (category === "ai") {
    return (
      <svg
        viewBox="0 0 28 28"
        className="h-7 w-7 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="3"
          width="24"
          height="22"
          rx="7"
          fill={tone}
          stroke="#14140f"
          strokeWidth="1.6"
        />
        <rect
          x="7"
          y="10"
          width="3"
          height="10"
          rx="1.5"
          fill="#14140f"
          className="stack-eq-bar"
        />
        <rect
          x="12.5"
          y="7"
          width="3"
          height="13"
          rx="1.5"
          fill="#14140f"
          className="stack-eq-bar"
          style={{ animationDelay: "0.22s" }}
        />
        <rect
          x="18"
          y="11"
          width="3"
          height="9"
          rx="1.5"
          fill="#14140f"
          className="stack-eq-bar"
          style={{ animationDelay: "0.44s" }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" aria-hidden="true">
      <polygon
        points="14,2 25,8.5 25,19.5 14,26 3,19.5 3,8.5"
        fill={tone}
        stroke="#14140f"
        strokeWidth="1.6"
      />
      <circle
        cx="14"
        cy="14"
        r="5.5"
        fill="none"
        stroke="#14140f"
        strokeWidth="1.5"
        strokeDasharray="4 2.5"
        className="stack-glyph-orbit"
      />
      <circle cx="14" cy="14" r="2" fill="#14140f" />
    </svg>
  );
}

export function StackFilterGrid({
  soundEnabled = false,
}: {
  soundEnabled?: boolean;
}) {
  const [activeGroup, setActiveGroup] = useState<SkillGroup["id"]>("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(ALL_SKILLS[0]);
  const [tickerPaused, setTickerPaused] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleSkills =
    activeGroup === "all"
      ? ALL_SKILLS
      : ALL_SKILLS.filter((s) => s.category === activeGroup);

  const rowA = ALL_SKILLS.slice(0, 12);
  const rowB = ALL_SKILLS.slice(12);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (!CSS.supports("animation-delay: calc(sibling-index() * 0.1s)")) {
      Array.from(el.children).forEach((child, idx) => {
        (child as HTMLElement).style.setProperty(
          "--sibling-index",
          String(idx + 1)
        );
      });
    }
  }, [activeGroup]);

  const handleFilter = (next: SkillGroup["id"]) => {
    playClickSound(soundEnabled, 540);
    const nextVisible =
      next === "all"
        ? ALL_SKILLS
        : ALL_SKILLS.filter((s) => s.category === next);
    if (
      nextVisible.length > 0 &&
      !nextVisible.some((s) => s.name === selectedSkill.name)
    ) {
      setSelectedSkill(nextVisible[0]);
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!document.startViewTransition || prefersReduced) {
      setActiveGroup(next);
      return;
    }

    const vt = document.startViewTransition(() => {
      flushSync(() => {
        setActiveGroup(next);
      });
    });
    vt.finished.catch(() => {});
  };

  const handleSelectSkill = (skill: SkillItem) => {
    playClickSound(soundEnabled, 620);
    setSelectedSkill(skill);
    if (activeGroup !== "all" && activeGroup !== skill.category) {
      handleFilter(skill.category);
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      `${Math.round(e.clientX - rect.left)}px`
    );
    e.currentTarget.style.setProperty(
      "--my",
      `${Math.round(e.clientY - rect.top)}px`
    );
  };

  const activeTone = CATEGORY_TONES[selectedSkill.category];

  return (
    <div className="space-y-6">
      {/* Live Kinetic Stack Marquee Ribbon */}
      <div
        data-paused={tickerPaused}
        className="stack-marquee-wrap overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3.5 shadow-xs"
      >
        <div className="mb-2.5 flex items-center justify-between px-4">
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#10b981] stack-glyph-pulse"
            />
            LIVE RUNTIME STREAM · CLICK ANY CHIP TO INSPECT
          </div>
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled, tickerPaused ? 600 : 420);
              setTickerPaused((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--ink)]"
          >
            {tickerPaused ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                Play ticker
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                Pause ticker
              </>
            )}
          </button>
        </div>

        <div className="stack-marquee-mask space-y-2.5 overflow-hidden">
          {[
            { items: rowA, dir: "left" as const },
            { items: rowB, dir: "right" as const },
          ].map((track) => (
            <div
              key={track.dir}
              data-dir={track.dir}
              className="stack-marquee-track"
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 || undefined}
                  className="flex shrink-0 items-center gap-2.5"
                >
                  {track.items.map((skill) => {
                    const tone = CATEGORY_TONES[skill.category];
                    const isPicked = selectedSkill.name === skill.name;
                    return (
                      <button
                        key={`${dup}-${skill.name}`}
                        type="button"
                        tabIndex={dup === 1 ? -1 : 0}
                        onClick={() => handleSelectSkill(skill)}
                        className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 ${
                          isPicked
                            ? "border-[var(--ink)] bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-[2px_3px_0_var(--ink)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:-translate-y-0.5 hover:border-[var(--ink)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full border border-[#14140f]/40"
                          style={{ backgroundColor: tone }}
                        />
                        <span>{skill.name}</span>
                        <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-65">
                          {skill.signal}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Bar + Live Spotlight Console */}
      <div className="grid items-center gap-4 lg:grid-cols-12">
        <div className="flex flex-wrap items-center gap-2 lg:col-span-5">
          {SKILL_GROUPS.map((group) => {
            const isSelected = group.id === activeGroup;
            const count =
              group.id === "all" ? ALL_SKILLS.length : group.items.length;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleFilter(group.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "border-2 border-[var(--ink)] bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-[2px_3px_0_var(--ink)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
                }`}
              >
                {group.id !== "all" ? (
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-[#14140f]/35"
                    style={{ backgroundColor: group.tone }}
                  />
                ) : null}
                <span>{group.label}</span>
                <span className="font-[family-name:var(--font-mono)] text-[10px] opacity-70">
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Selected Tool Proof Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-surface)] px-4 py-3 shadow-[3px_4px_0_var(--ink)] sm:flex-nowrap lg:col-span-7">
          <div className="flex min-w-0 items-center gap-3">
            <CategoryGlyph
              category={selectedSkill.category}
              tone={activeTone}
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--text-primary)]">
                  {selectedSkill.name}
                </span>
                <span
                  className="rounded-full border border-[#14140f]/20 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#14140f]"
                  style={{ backgroundColor: activeTone }}
                >
                  {selectedSkill.signal}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--text-muted)]">
                  {CATEGORY_LABELS[selectedSkill.category]}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                {selectedSkill.note} ·{" "}
                <span className="font-semibold text-[var(--text-primary)]">
                  {selectedSkill.usedIn}
                </span>
              </p>
            </div>
          </div>

          <a
            href="#work"
            onClick={() => playClickSound(soundEnabled, 520)}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--ink)]"
          >
            See in work
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Balanced Interactive Pointer-Spotlight Bento Grid (Zero Orphans) */}
      <div
        key={activeGroup}
        ref={gridRef}
        className={`grid gap-3.5 sm:grid-cols-2 ${
          visibleSkills.length === 8
            ? "lg:grid-cols-4"
            : visibleSkills.length <= 6
              ? "lg:grid-cols-3"
              : "lg:grid-cols-3 xl:grid-cols-4"
        }`}
      >
        {visibleSkills.map((skill, idx) => {
          const vtName = `skill-${skill.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          const tone = CATEGORY_TONES[skill.category];
          const isSelected = selectedSkill.name === skill.name;
          const spanLead = visibleSkills.length === 5 && idx === 0;

          return (
            <button
              key={skill.name}
              type="button"
              data-selected={isSelected}
              onPointerMove={handleCardPointerMove}
              onMouseEnter={() => setSelectedSkill(skill)}
              onFocus={() => setSelectedSkill(skill)}
              onClick={() => handleSelectSkill(skill)}
              style={
                {
                  viewTransitionName: vtName,
                  "--skill-tone": tone,
                } as React.CSSProperties
              }
              className={`skill-card-interactive skill-card-vt group flex flex-col justify-between rounded-[20px] border border-[var(--border-subtle)] p-4 text-left ${
                spanLead ? "lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <CategoryGlyph category={skill.category} tone={tone} />
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-sm font-bold leading-tight text-[var(--text-primary)]">
                        {skill.name}
                      </h3>
                      <div className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {skill.category}
                      </div>
                    </div>
                  </div>

                  <span
                    className="shrink-0 rounded-full border border-[#14140f]/20 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#14140f]"
                    style={{ backgroundColor: tone }}
                  >
                    {skill.signal}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {skill.note}
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 font-[family-name:var(--font-mono)] text-[10px]">
                <span className="truncate font-semibold text-[var(--text-primary)]">
                  {skill.usedIn}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                  style={{ backgroundColor: tone }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
