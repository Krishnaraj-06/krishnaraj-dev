"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Brain,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  MapPin,
  Minus,
  Network,
  Radio,
  Search,
  Server,
  ShieldCheck,
  Table2,
  Terminal,
} from "lucide-react";
import {
  STACK_VAULT,
  type VaultDomainId,
  type VaultTechItem,
} from "@/data/portfolio";
import { playClickSound } from "@/utils/sound";

function TechMiniIcon({ icon }: { icon: VaultTechItem["icon"] }) {
  const cls =
    "vault-tech-icon h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]";
  switch (icon) {
    case "terminal":
      return <Terminal className={cls} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "server":
      return <Server className={cls} aria-hidden="true" />;
    case "radio":
      return <Radio className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "layout":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "map":
      return <MapPin className={cls} aria-hidden="true" />;
    case "brain":
      return <Brain className={cls} aria-hidden="true" />;
    case "search":
      return <Search className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "table":
      return <Table2 className={cls} aria-hidden="true" />;
    case "database":
      return <Database className={cls} aria-hidden="true" />;
    case "graph":
      return <Network className={cls} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={cls} aria-hidden="true" />;
    case "box":
      return <Box className={cls} aria-hidden="true" />;
    case "check":
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case "git":
      return <GitBranch className={cls} aria-hidden="true" />;
  }
}

export function StackFilterGrid({
  soundEnabled = false,
  onInspectProjectId,
}: {
  soundEnabled?: boolean;
  onInspectProjectId?: (projectId: string) => void;
}) {
  // Initial state: zero technologies exposed until visitor explores a domain
  const [expandedId, setExpandedId] = useState<VaultDomainId | null>(null);
  const [pinnedTech, setPinnedTech] = useState<VaultTechItem | null>(null);
  const [hoveredTech, setHoveredTech] = useState<VaultTechItem | null>(null);
  const vaultRef = useRef<HTMLDivElement>(null);

  const inspectedTech = hoveredTech ?? pinnedTech;

  // Fallback --sibling-index injection only for browsers without CSS sibling-index()
  useEffect(() => {
    if (!expandedId || !vaultRef.current) return;
    if (CSS.supports("animation-delay: calc(sibling-index() * 0.1s)")) return;
    const panel = vaultRef.current.querySelector(
      `[data-vault-panel="${expandedId}"]`
    );
    if (!panel) return;
    const groups = panel.querySelectorAll("[data-vault-group-list]");
    groups.forEach((groupEl) => {
      Array.from(groupEl.children).forEach((child, idx) => {
        (child as HTMLElement).style.setProperty(
          "--sibling-index",
          String(idx + 1)
        );
      });
    });
  }, [expandedId]);

  // Allow Escape key to collapse active module cleanly
  useEffect(() => {
    if (!expandedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedId(null);
        setPinnedTech(null);
        setHoveredTech(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedId]);

  const toggleDomain = (domainId: VaultDomainId) => {
    const next = expandedId === domainId ? null : domainId;
    playClickSound(soundEnabled, next ? 580 : 440);
    setExpandedId(next);
    setPinnedTech(null);
    setHoveredTech(null);
  };

  const stepDomain = (delta: -1 | 1) => {
    const currentIdx = STACK_VAULT.findIndex((d) => d.id === expandedId);
    if (currentIdx === -1) return;
    const nextIdx =
      (currentIdx + delta + STACK_VAULT.length) % STACK_VAULT.length;
    playClickSound(soundEnabled, delta > 0 ? 600 : 520);
    setExpandedId(STACK_VAULT[nextIdx].id);
    setPinnedTech(null);
    setHoveredTech(null);
  };

  const handleRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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

  return (
    <div
      ref={vaultRef}
      className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] shadow-[0_6px_24px_rgba(20,20,15,0.04)]"
    >
      {STACK_VAULT.map((domain) => {
        const isOpen = expandedId === domain.id;
        const panelId = `vault-panel-${domain.id}`;

        return (
          <div
            key={domain.id}
            data-open={isOpen}
            onPointerMove={handleRowPointerMove}
            className="vault-domain-row"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleDomain(domain.id)}
                className="vault-domain-trigger flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
              >
                <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">
                  {/* Interactive octagonal/circular architectural dial */}
                  <span
                    aria-hidden="true"
                    className="vault-index-ring mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--text-muted)] sm:mt-0"
                  >
                    {domain.index}
                  </span>

                  <div className="vault-domain-title-wrap min-w-0">
                    <div className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                      {domain.title}
                    </div>
                    <p className="mt-0.5 text-sm leading-snug text-[var(--text-secondary)]">
                      {domain.summary}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`vault-trigger-pill inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-wide ${
                    isOpen
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper-contrast)] shadow-[2px_3px_0_var(--border-strong)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  }`}
                >
                  <span className="hidden sm:inline">
                    {isOpen ? "Collapse" : "Explore"}
                  </span>
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="vault-chevron h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              data-vault-panel={domain.id}
              data-open={isOpen}
              aria-hidden={!isOpen}
              {...(!isOpen ? { inert: true } : {})}
              className="vault-accordion-panel"
            >
              <div className="vault-accordion-inner">
                <div className="vault-chamber-surface relative border-t border-[var(--border-subtle)] px-5 pt-5 pb-6 sm:pl-[5.25rem] sm:pr-7">
                  {/* Hairline architectural scan beam sweeping across on unlock */}
                  {isOpen ? (
                    <div
                      key={`beam-${domain.id}`}
                      aria-hidden="true"
                      className="vault-scan-beam pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-[var(--ink)]"
                    />
                  ) : null}

                  {/* Structured purpose groups (technologies cascade in cleanly) */}
                  <div className="grid gap-6 md:grid-cols-2">
                    {domain.groups.map((group, gIdx) => (
                      <div
                        key={group.purposeLabel}
                        className="vault-group-block"
                        style={{ animationDelay: `${gIdx * 55}ms` }}
                      >
                        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--ink)] opacity-45"
                          />
                          <span>{group.purposeLabel}</span>
                        </div>

                        <div
                          data-vault-group-list
                          className="mt-2.5 flex flex-wrap gap-2"
                        >
                          {group.items.map((tech) => {
                            const isActive =
                              inspectedTech?.name === tech.name;
                            return (
                              <button
                                key={tech.name}
                                type="button"
                                data-active={isActive}
                                aria-pressed={pinnedTech?.name === tech.name}
                                onMouseEnter={() => setHoveredTech(tech)}
                                onMouseLeave={() => setHoveredTech(null)}
                                onFocus={() => setHoveredTech(tech)}
                                onBlur={() => setHoveredTech(null)}
                                onClick={() => {
                                  playClickSound(soundEnabled, 600);
                                  setPinnedTech((prev) =>
                                    prev?.name === tech.name ? null : tech
                                  );
                                }}
                                className="vault-tech-token inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                              >
                                <TechMiniIcon icon={tech.icon} />
                                <span>{tech.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Animated Signal Bridge revealing project links strictly on hover / select */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-subtle)] pt-3.5">
                    {inspectedTech ? (
                      <div
                        key={inspectedTech.name}
                        className="vault-signal-enter flex flex-1 flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--ink)] bg-[var(--ink)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[var(--paper-contrast)]">
                            {inspectedTech.name}
                          </span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {inspectedTech.purpose}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {/* Minimal animated SVG signal trace */}
                          <svg
                            viewBox="0 0 48 12"
                            className="hidden h-3 w-11 shrink-0 text-[var(--text-muted)] sm:block"
                            aria-hidden="true"
                          >
                            <line
                              x1="2"
                              y1="6"
                              x2="44"
                              y2="6"
                              stroke="currentColor"
                              strokeWidth="1.25"
                              strokeDasharray="3 3"
                              className="vault-wire-dash"
                            />
                            <circle
                              cx="2"
                              cy="6"
                              r="2.4"
                              fill="var(--ink)"
                              className="vault-wire-dot"
                            />
                          </svg>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {inspectedTech.projects.map((proj) =>
                              proj.projectId && onInspectProjectId ? (
                                <button
                                  key={proj.label}
                                  type="button"
                                  onClick={() => {
                                    playClickSound(soundEnabled, 560);
                                    onInspectProjectId(proj.projectId!);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[2px_2px_0_var(--ink)]"
                                >
                                  <span>{proj.label}</span>
                                  <ArrowUpRight
                                    className="h-2.5 w-2.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              ) : (
                                <span
                                  key={proj.label}
                                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[var(--text-secondary)]"
                                >
                                  {proj.label}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                        Hover or select a technology to trace its production role and projects.
                      </p>
                    )}

                    {/* Clean Prev / Next Domain Stepper + Collapse control */}
                    <div className="ml-auto flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous technical domain"
                        onClick={() => stepDomain(-1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
                      >
                        <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next technical domain"
                        onClick={() => stepDomain(1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
                      >
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
