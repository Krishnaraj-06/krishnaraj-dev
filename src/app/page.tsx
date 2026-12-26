"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FileText,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  ThemeToggle,
  toggleColorSchemeWithRipple,
} from "@/components/ThemeToggle";
import { CursorPet } from "@/components/CursorPet";
import { SymbioteCanvas } from "@/components/SymbioteCanvas";
import { SignalPostTotem } from "@/components/SignalPostTotem";
import { Desk3DRoom } from "@/components/Desk3DRoom";
import { FannedProjectDeck } from "@/components/FannedProjectDeck";
import { WorkGridSection } from "@/components/WorkGridSection";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { ProofDeck } from "@/components/ProofDeck";
import { NotesSlider } from "@/components/NotesSlider";
import { StackFilterGrid } from "@/components/StackFilterGrid";
import { TimezoneWidget } from "@/components/TimezoneWidget";
import { ProjectSpecDialog } from "@/components/ProjectSpecDialog";
import { CommandMenu } from "@/components/CommandMenu";
import { MiniGameDialog } from "@/components/MiniGameDialog";
import { playClickSound } from "@/utils/sound";
import {
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  WORKFLOW_STEPS,
  type ProjectCardItem,
} from "@/data/portfolio";

const GREETINGS = ["Namaste", "Hello", "Hola", "Bonjour", "Ni hao"];

const CRAFT_PREVIEWS: Record<
  string,
  { badge: string; tone: string; summary: string; ctaLabel: string; ctaHref: string }
> = {
  backends: {
    badge: "FASTAPI · EXPRESS",
    tone: "#8db8ff",
    summary: "19 FastAPI + 40 Express endpoints with JWT RBAC & advisory locks",
    ctaLabel: "Inspect AgentGraph-SE",
    ctaHref: "#work",
  },
  pipelines: {
    badge: "PGSQL · NEO4J · QDRANT",
    tone: "#cdeb6a",
    summary: "500-record graph batches, 1536-d Qdrant vectors & PostGIS fusion",
    ctaLabel: "Test Lock Sandbox",
    ctaHref: "#craft",
  },
  motion: {
    badge: "60FPS UI · VIEW TRANSITIONS",
    tone: "#ffd84d",
    summary: "Compositor animations, Web Audio tactile synth & interactive 3D desk",
    ctaLabel: "Explore Stack Ticker",
    ctaHref: "#craft",
  },
};

function updateCardSpotlight(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${Math.round(e.clientX - rect.left)}px`);
  e.currentTarget.style.setProperty("--my", `${Math.round(e.clientY - rect.top)}px`);
}

export default function HomePage() {
  const [inspectedProject, setInspectedProject] =
    useState<ProjectCardItem | null>(null);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [selectedCraft, setSelectedCraft] = useState<string>("motion");
  const [greetingIndex, setGreetingIndex] = useState(0);

  // Sync shareable ?project=<id> query param on initial load
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("project");
    if (!id) return;
    const match = PROJECTS.find((p) => p.id === id);
    if (match) {
      queueMicrotask(() => setInspectedProject(match));
    }
  }, []);

  const openProjectWithDeepLink = useCallback((project: ProjectCardItem) => {
    setInspectedProject(project);
    const url = new URL(window.location.href);
    url.searchParams.set("project", project.id);
    window.history.replaceState({}, "", url.toString());
  }, []);

  const closeProjectWithDeepLink = useCallback(() => {
    setInspectedProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState({}, "", url.toString());
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setGreetingIndex((i) => (i + 1) % GREETINGS.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  // Scrollspy active section tracking & scroll-progress fallback
  useEffect(() => {
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Primary"] a')
    );
    const sectionEls = navLinks
      .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") ?? ""))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.setAttribute("aria-current", active ? "true" : "false");
          });
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    sectionEls.forEach((el) => io.observe(el));

    const progressEl = document.getElementById("scroll-progress");
    const onScrollProgress = () => {
      if (!progressEl) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${pct})`;
    };
    const needsProgressJs = !CSS.supports("animation-timeline", "scroll()");
    if (needsProgressJs) {
      onScrollProgress();
      window.addEventListener("scroll", onScrollProgress, { passive: true });
    }

    return () => {
      io.disconnect();
      if (needsProgressJs) {
        window.removeEventListener("scroll", onScrollProgress);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playClickSound(soundEnabled, 660);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, [soundEnabled]);

  const handleAskCapability = (topic: string) => {
    if (topic.includes("Backend")) openProjectWithDeepLink(PROJECTS[0]);
    else if (topic.includes("Data")) openProjectWithDeepLink(PROJECTS[3]);
    else if (topic.includes("AI")) openProjectWithDeepLink(PROJECTS[1]);
    else openProjectWithDeepLink(PROJECTS[2]);
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div id="scroll-progress" aria-hidden="true" className="scroll-progress-hairline" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Floating Centered Pill Navigation */}
      <header className="pointer-events-none fixed top-3 right-0 left-0 z-40 flex justify-center px-4">
        <div className="pill-nav pointer-events-auto flex items-center gap-1 rounded-full p-1.5 shadow-[0_8px_28px_rgba(20,20,15,0.08)] sm:gap-1.5">
          <a
            href="#"
            className="inline-flex h-9 items-center gap-2 rounded-full pl-1.5 pr-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)]"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14140f] bg-[var(--tone-yellow)] font-[family-name:var(--font-pixel)] text-sm font-bold text-[#14140f]"
            >
              K
            </span>
            <span className="hidden sm:inline">{PROFILE.firstName}</span>
          </a>

          <nav aria-label="Primary" className="primary-scrollspy hidden items-center gap-0.5 lg:flex">
            {[
              { label: "Work", href: "#work" },
              { label: "Sandboxes", href: "#craft" },
              { label: "Process", href: "#process" },
              { label: "Experience", href: "#experience" },
              { label: "Notes", href: "#notes" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => playClickSound(soundEnabled, 460)}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled, 520);
              setCmdkOpen(true);
            }}
            aria-label="Open quick menu (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              playClickSound(next, 680);
            }}
            aria-label={soundEnabled ? "Mute tactile UI sounds" : "Enable tactile UI sounds"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <ThemeToggle />

          <a
            href={PROFILE.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound(soundEnabled, 580)}
            className="inline-flex h-9 items-center gap-1 rounded-full bg-[var(--ink)] px-3.5 text-xs font-semibold text-[var(--paper-contrast)] transition-opacity hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </header>

      <CursorPet />
      <SymbioteCanvas />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* HERO — SPLIT EDITORIAL STUDIO + INTERACTIVE SIGNAL TOTEM + 3D WORKSTATION + FANNED DECK */}
        <section className="relative overflow-hidden px-5 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
              {/* LEFT: Editorial Intro + Figma-Handled Interactive Headline + About/Stack Matrix */}
              <div className="text-left">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  Hi, I&rsquo;m {PROFILE.firstName} · Software Engineer from India
                </p>

                <h1 className="mt-3.5 text-4xl leading-[1.05] font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]">
                  I&rsquo;m {PROFILE.firstName}. I design &amp; engineer resilient{" "}
                  <span className="font-[family-name:var(--font-pixel)] font-normal text-[#2563eb]">
                    systems
                  </span>
                  .
                </h1>

                {/* Interactive Figma Selection Line ("I build in backends, pipelines and ▶ motion.") */}
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-xl font-medium tracking-tight text-[var(--text-secondary)] sm:text-2xl">
                  <span>I build in</span>

                  {(
                    [
                      { id: "backends", label: "backends", dim: "FastAPI · Node" },
                      { id: "pipelines", label: "pipelines", dim: "PG · Neo4j" },
                      { id: "motion", label: "motion", dim: "▶ 60fps UI", hasPlay: true },
                    ] as const
                  ).map((item, idx) => (
                    <span key={item.id} className="inline-flex items-center gap-1.5">
                      {idx === 2 && (
                        <span className="text-[var(--text-muted)]">and</span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound(soundEnabled, 600);
                          setSelectedCraft(item.id);
                        }}
                        onMouseEnter={() => setSelectedCraft(item.id)}
                        data-selected={selectedCraft === item.id ? "true" : "false"}
                        className="figma-word cursor-pointer font-semibold text-[var(--text-primary)] focus-visible:outline-none"
                      >
                        <span className="figma-word-box" aria-hidden="true">
                          <span className="figma-handle -top-[3px] -left-[3px]" />
                          <span className="figma-handle -top-[3px] -right-[3px]" />
                          <span className="figma-handle -bottom-[3px] -left-[3px]" />
                          <span className="figma-handle -bottom-[3px] -right-[3px]" />
                          <span className="absolute -top-5 left-0 rounded bg-[#2563eb] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold whitespace-nowrap text-white">
                            {item.dim}
                          </span>
                        </span>
                        {"hasPlay" in item && item.hasPlay && (
                          <Play
                            className="mr-1 inline h-4 w-4 fill-current text-[#2563eb]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.label}</span>
                      </button>
                      {idx === 0 && <span>,</span>}
                    </span>
                  ))}
                  <span>.</span>
                </div>

                {/* Live Craft Telemetry synced to selectedCraft */}
                {CRAFT_PREVIEWS[selectedCraft] ? (
                  <div className="mt-4 flex max-w-xl flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-xs">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="shrink-0 rounded-full border border-[#14140f]/25 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#14140f]"
                        style={{ backgroundColor: CRAFT_PREVIEWS[selectedCraft].tone }}
                      >
                        {CRAFT_PREVIEWS[selectedCraft].badge}
                      </span>
                      <span className="truncate text-xs text-[var(--text-secondary)]">
                        {CRAFT_PREVIEWS[selectedCraft].summary}
                      </span>
                    </div>
                    <a
                      href={CRAFT_PREVIEWS[selectedCraft].ctaHref}
                      onClick={() => playClickSound(soundEnabled, 560)}
                      className="inline-flex shrink-0 items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[var(--accent)] hover:underline"
                    >
                      {CRAFT_PREVIEWS[selectedCraft].ctaLabel}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}

                <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                  Former AI Intern at{" "}
                  <strong className="text-[var(--text-primary)]">Cisco</strong> · B.E.
                  Computer Engineering (&rsquo;27).
                </p>

                {/* CTAs + Quick Social Strip */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#work"
                    onClick={() => playClickSound(soundEnabled, 540)}
                    className="chunk chunk-yellow inline-flex h-11 items-center gap-2 px-5 text-xs"
                  >
                    See my work
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    onClick={() => playClickSound(soundEnabled, 480)}
                    className="chunk inline-flex h-11 items-center gap-2 px-5 text-xs"
                  >
                    Let&rsquo;s talk
                  </a>

                  <div className="ml-1 flex items-center gap-1.5">
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      aria-label="Send email"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--text-primary)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* RIGHT: Checkered Studio Backdrop + Interactive Signal Post Totem */}
              <div className="studio-checkerboard relative rounded-[32px] border border-[var(--border-subtle)] p-4 sm:p-6">
                <SignalPostTotem
                  soundEnabled={soundEnabled}
                  onToggleSound={() => {
                    const next = !soundEnabled;
                    setSoundEnabled(next);
                    playClickSound(next, 680);
                  }}
                />
              </div>
            </div>

            {/* Bright 3D Interactive Workstation */}
            <Desk3DRoom soundEnabled={soundEnabled} />

            {/* Reference-Inspired Fanned Template Cards (Click directly to inspect!) */}
            <div className="mt-8">
              <FannedProjectDeck
                projects={PROJECTS}
                selectedId={inspectedProject?.id ?? PROJECTS[0].id}
                soundEnabled={soundEnabled}
                onInspectProject={openProjectWithDeepLink}
              />
            </div>
          </div>
        </section>

        {/* SELECTED WORK GRID ("THINGS I BUILT RECENTLY") */}
        <section
          id="work"
          tabIndex={-1}
          className="scroll-reveal scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-16 outline-none sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  SELECTED WORK
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  Things I built recently
                </h2>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="chunk inline-flex h-11 items-center gap-2 px-4 text-xs"
              >
                View all
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <WorkGridSection
              projects={PROJECTS}
              onOpenProject={(p) => {
                playClickSound(soundEnabled, 560);
                openProjectWithDeepLink(p);
              }}
            />
          </div>
        </section>

        {/* INTERACTIVE ENGINEERING SANDBOXES ("I CAN HELP YOU BUILD") */}
        <section
          id="craft"
          tabIndex={-1}
          className="scroll-reveal scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-16 outline-none sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  LIVE ENGINEERING SANDBOXES
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  Test how my systems behave
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                Expand any slab to test advisory locking, polyglot queries, NetSage
                fault checks, or AttendIQ check-in rules live.
              </p>
            </div>

            <ServicesAccordion
              soundEnabled={soundEnabled}
              onAskAbout={handleAskCapability}
            />
          </div>
        </section>

        {/* HOW I WORK + LIVE TIMEZONES */}
        <section
          id="process"
          tabIndex={-1}
          className="scroll-reveal scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-16 outline-none sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              HOW I WORK
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Remote, on your hours
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item, sIdx) => {
                const stepTones = ["#ff7a45", "#8db8ff", "#ffd84d", "#cdeb6a"];
                const tone = stepTones[sIdx % stepTones.length];
                return (
                  <div
                    key={item.step}
                    onPointerMove={updateCardSpotlight}
                    style={{ "--card-tone": tone } as React.CSSProperties}
                    className="tactile-spotlight-card group flex flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] p-5 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        <span>{item.step}</span>
                        <span
                          className="rounded-full border border-[#14140f]/20 px-2.5 py-0.5 font-bold text-[#14140f]"
                          style={{ backgroundColor: tone }}
                        >
                          {item.tag}
                        </span>
                      </div>

                      {/* Animated Visual Workflow Micro-Diagram */}
                      <div className="mt-4 flex h-16 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3">
                        {item.visualType === "race" ? (
                          <svg viewBox="0 0 180 40" className="h-9 w-full" aria-hidden="true">
                            <circle cx="24" cy="20" r="10" fill="#ff7a45" stroke="#14140f" strokeWidth="1.8" className="work-pulse-node" />
                            <path d="M36 20H72" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 2" className="process-flow-dash" />
                            <rect x="74" y="9" width="38" height="22" rx="6" fill="#ffd84d" stroke="#14140f" strokeWidth="1.8" />
                            <text x="93" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">LOCK</text>
                            <path d="M114 20H142" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 2" className="process-flow-dash" />
                            <circle cx="154" cy="20" r="10" fill="#cdeb6a" stroke="#14140f" strokeWidth="1.8" />
                          </svg>
                        ) : item.visualType === "polyglot" ? (
                          <svg viewBox="0 0 180 40" className="h-9 w-full" aria-hidden="true">
                            <path d="M40 20H140" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" className="process-flow-dash" />
                            <rect x="8" y="9" width="48" height="22" rx="6" fill="#8db8ff" stroke="#14140f" strokeWidth="1.6" />
                            <text x="32" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">PGSQL</text>
                            <rect x="66" y="9" width="48" height="22" rx="6" fill="#cdeb6a" stroke="#14140f" strokeWidth="1.6" className="work-pulse-node" />
                            <text x="90" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">Neo4j</text>
                            <rect x="124" y="9" width="48" height="22" rx="6" fill="#f5a9cb" stroke="#14140f" strokeWidth="1.6" />
                            <text x="148" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">Qdrant</text>
                          </svg>
                        ) : item.visualType === "guard" ? (
                          <svg viewBox="0 0 180 40" className="h-9 w-full" aria-hidden="true">
                            <rect x="10" y="9" width="46" height="22" rx="6" fill="#e9e7df" stroke="#14140f" strokeWidth="1.6" />
                            <text x="33" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">JSON</text>
                            <path d="M58 20H78" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 2" className="process-flow-dash" />
                            <polygon points="94,7 110,14 106,31 94,35 82,31 78,14" fill="#ffd84d" stroke="#14140f" strokeWidth="1.8" className="work-pulse-node" />
                            <path d="M110 20H130" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 2" className="process-flow-dash" />
                            <rect x="132" y="9" width="38" height="22" rx="6" fill="#cdeb6a" stroke="#14140f" strokeWidth="1.6" />
                            <text x="151" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">PASS</text>
                          </svg>
                        ) : (
                          <svg viewBox="0 0 180 40" className="h-9 w-full" aria-hidden="true">
                            <circle cx="28" cy="20" r="10" fill="#cdeb6a" stroke="#14140f" strokeWidth="1.6" />
                            <text x="28" y="23" textAnchor="middle" fontSize="8" fontWeight="800" fill="#14140f">✓</text>
                            <path d="M40 20H66" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 2" className="process-flow-dash" />
                            <circle cx="78" cy="20" r="10" fill="#cdeb6a" stroke="#14140f" strokeWidth="1.6" />
                            <text x="78" y="23" textAnchor="middle" fontSize="8" fontWeight="800" fill="#14140f">✓</text>
                            <path d="M90 20H116" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 2" className="process-flow-dash" />
                            <rect x="118" y="9" width="52" height="22" rx="6" fill="#8db8ff" stroke="#14140f" strokeWidth="1.6" className="work-pulse-node" />
                            <text x="144" y="23" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14140f">DEPLOY</text>
                          </svg>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-snug text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6">
              <TimezoneWidget />
            </div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section
          id="experience"
          tabIndex={-1}
          className="scroll-reveal scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-16 outline-none sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              EXPERIENCE
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Where I&rsquo;ve worked
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {EXPERIENCE_TIMELINE.map((item) => (
                <article
                  key={item.id}
                  onPointerMove={updateCardSpotlight}
                  style={{ "--card-tone": item.accent } as React.CSSProperties}
                  className="tactile-spotlight-card group flex flex-col justify-between rounded-[26px] border border-[var(--border-subtle)] p-6 shadow-xs sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#14140f]/20 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#14140f]"
                        style={{ backgroundColor: item.accent }}
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#14140f] stack-glyph-pulse"
                        />
                        {item.period}
                      </span>
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--text-primary)]">
                        {item.stat}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                      {item.role} · {item.org}
                    </h3>

                    {/* Visual Flow Strip */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 transition-colors group-hover:border-[var(--ink)]/30">
                      {item.pipeline.map((node, idx) => (
                        <div key={node} className="inline-flex items-center gap-1.5">
                          <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-[var(--text-primary)] transition-transform duration-200 group-hover:-translate-y-0.5">
                            {node}
                          </span>
                          {idx < item.pipeline.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[var(--accent)]"
                            >
                              &rarr;
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.highlights[0]}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                      {item.location}
                    </span>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        {item.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DRAGGABLE PROOF STACK ("drag me <->") */}
        <section className="scroll-reveal border-t border-[var(--border-subtle)] px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <ProofDeck />
          </div>
        </section>

        {/* FIELD NOTES SLIDER ("THINGS I'M FIGURING OUT") */}
        <section
          id="notes"
          tabIndex={-1}
          className="scroll-reveal scroll-mt-20 border-t border-[var(--border-subtle)] px-5 py-16 outline-none sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                NOTES
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Things I&rsquo;m figuring out
              </h2>
            </div>

            <NotesSlider />
          </div>
        </section>

        {/* INTERACTIVE STACK VAULT */}
        <section
          aria-labelledby="stack-vault-heading"
          className="scroll-reveal border-t border-[var(--border-subtle)] px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                  ENGINEERING STACK
                </div>
                <h2
                  id="stack-vault-heading"
                  className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
                >
                  Interactive Stack Vault
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                Select a domain to explore the underlying tools. Hover or select any
                technology to trace its shipped project context.
              </p>
            </div>

            <StackFilterGrid
              soundEnabled={soundEnabled}
              onInspectProjectId={(projectId) => {
                const match = PROJECTS.find((p) => p.id === projectId);
                if (match) openProjectWithDeepLink(match);
              }}
            />
          </div>
        </section>

        {/* EDITORIAL CONTACT ("GOT AN ENGINEERING TEAM?" + GREETING CYCLER) */}
        <section
          id="contact"
          tabIndex={-1}
          className="scroll-reveal scroll-mt-20 border-t border-[var(--border-subtle)] px-5 pt-16 pb-14 outline-none sm:px-8 sm:pt-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 text-sm shadow-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#10b981]"
              />
              <span className="font-[family-name:var(--font-pixel)] text-base">
                {GREETINGS[greetingIndex]}
              </span>
              <span className="text-[var(--text-secondary)]">
                · Open for 2027 SDE Roles
              </span>
            </div>

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-5xl leading-[0.94] font-bold tracking-[-0.05em] text-[var(--text-primary)] sm:text-7xl lg:text-8xl">
                  Got an engineering team?
                </h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--text-secondary)]">
                  Tell me what you&rsquo;re building. I reply within a day, usually
                  faster.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="chunk chunk-yellow inline-flex h-13 items-center gap-2 px-5 text-xs"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy {PROFILE.email}
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE.links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chunk inline-flex h-13 items-center gap-2 px-5 text-xs"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Resume PDF
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 self-end lg:col-span-5">
                {[
                  { label: "GitHub", sub: PROFILE.handle, href: PROFILE.links.github },
                  { label: "LinkedIn", sub: "krishnarajsingh06", href: PROFILE.links.linkedin },
                  { label: "LeetCode", sub: "Krishnaraj_007", href: PROFILE.links.leetcode },
                  { label: "X / Twitter", sub: "@codee_99", href: PROFILE.links.x },
                  { label: "Linktree", sub: "Krishnaraj_06", href: PROFILE.links.linktree },
                  { label: "Telephone", sub: PROFILE.phone, href: "tel:+919699588803" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--ink)]"
                  >
                    <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="mt-2 truncate text-sm font-bold text-[var(--text-primary)]">
                      {link.sub}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SIGNATURE FOOTER ("Tap to play CI Catcher") */}
      <footer className="px-5 pb-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-4 border-t border-[var(--border-subtle)] pt-6 font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)] md:grid-cols-3">
          <div>
            Created with coffee, late nights &amp; pytest. · © 2026 {PROFILE.name}
          </div>

          <div className="md:justify-self-center">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled, 620);
                setGameOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:border-[var(--ink)]"
            >
              <Gamepad2 className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
              Tap to play CI Catcher
            </button>
          </div>

          <div className="flex items-center gap-4 md:justify-self-end">
            <button
              type="button"
              onClick={() => setCmdkOpen(true)}
              className="underline hover:text-[var(--text-primary)]"
            >
              Ctrl/Cmd+K Menu
            </button>
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[var(--text-primary)]"
            >
              A4 Resume
            </a>
          </div>
        </div>
      </footer>

      {/* Accessible Live Copy Toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed right-6 bottom-6 z-50 rounded-2xl border-2 border-[#14140f] bg-[var(--tone-yellow)] px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-bold text-[#14140f] shadow-[3px_4px_0_#14140f] transition-all duration-300 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {copied ? `Copied ${PROFILE.email}` : ""}
      </div>

      <ProjectSpecDialog
        project={inspectedProject}
        onClose={closeProjectWithDeepLink}
      />

      <CommandMenu
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onInspectProject={openProjectWithDeepLink}
        onCopyEmail={handleCopyEmail}
        onToggleTheme={() => toggleColorSchemeWithRipple()}
      />

      <MiniGameDialog open={gameOpen} onClose={() => setGameOpen(false)} />
    </div>
  );
}
