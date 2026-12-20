"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { ALL_SKILLS, SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

export function StackFilterGrid() {
  const [activeGroup, setActiveGroup] = useState<SkillGroup["id"]>("all");

  const visibleSkills =
    activeGroup === "all"
      ? ALL_SKILLS
      : ALL_SKILLS.filter((s) => s.category === activeGroup);

  const handleFilter = (next: SkillGroup["id"]) => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!document.startViewTransition || prefersReduced) {
      setActiveGroup(next);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => {
        setActiveGroup(next);
      });
    });
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {SKILL_GROUPS.map((group) => {
          const isSelected = group.id === activeGroup;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleFilter(group.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill) => {
          const vtName = `skill-${skill.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <div
              key={skill.name}
              style={{ viewTransitionName: vtName }}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[0_10px_30px_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                  {skill.name}
                </h3>
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase text-[var(--accent)]">
                  {skill.category}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {skill.note}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
