"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Command,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, type ProjectCardItem } from "@/data/portfolio";

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  onInspectProject: (project: ProjectCardItem) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
}

interface PaletteItem {
  id: string;
  group: "Sections" | "Case Studies" | "Quick Actions";
  label: string;
  hint: string;
  run: () => void;
}

export function CommandMenu({
  open,
  onClose,
  onInspectProject,
  onCopyEmail,
  onToggleTheme,
}: CommandMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setQuery("");
      setCursor(0);
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "sec-work",
        group: "Sections",
        label: "Selected Work & Fanned Deck",
        hint: "#work",
        run: () => jump("work"),
      },
      {
        id: "sec-craft",
        group: "Sections",
        label: "Capabilities — How I Engineer",
        hint: "#craft",
        run: () => jump("craft"),
      },
      {
        id: "sec-experience",
        group: "Sections",
        label: "Where I've Worked — Timeline",
        hint: "#experience",
        run: () => jump("experience"),
      },
      {
        id: "sec-notes",
        group: "Sections",
        label: "Field Notes — Things I'm Figuring Out",
        hint: "#notes",
        run: () => jump("notes"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        label: "Contact & Resume",
        hint: "#contact",
        run: () => jump("contact"),
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: "Case Studies" as const,
        label: project.name,
        hint: project.badgeText,
        run: () => {
          onClose();
          onInspectProject(project);
        },
      })),
      {
        id: "act-theme",
        group: "Quick Actions",
        label: "Toggle Bright / Dark Theme",
        hint: "Animated View Transition",
        run: () => {
          onClose();
          onToggleTheme();
        },
      },
      {
        id: "act-copy",
        group: "Quick Actions",
        label: "Copy Email Address",
        hint: PROFILE.email,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-resume",
        group: "Quick Actions",
        label: "Open Single-Page A4 Resume PDF",
        hint: "/resume.pdf",
        run: () => {
          window.open(PROFILE.links.resume, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Quick Actions",
        label: "Open GitHub Profile",
        hint: PROFILE.handle,
        run: () => {
          window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-leetcode",
        group: "Quick Actions",
        label: "Open LeetCode Profile",
        hint: "Krishnaraj_007 · C++ & Python",
        run: () => {
          window.open(PROFILE.links.leetcode, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [onClose, onCopyEmail, onInspectProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const activeIdx = Math.min(cursor, Math.max(filtered.length - 1, 0));

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (filtered.length ? (c + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) =>
        filtered.length ? (c - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="cmdk-title"
      className="cmdk-dialog"
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <label htmlFor="cmdk-search" id="cmdk-title" className="sr-only">
            Quick command menu
          </label>
          <input
            id="cmdk-search"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to project, section, theme, or resume..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[54dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching sections, projects, or actions.
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setCursor(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.group === "Case Studies" ? (
                          <FolderGit2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                        ) : item.group === "Quick Actions" ? (
                          item.id === "act-theme" ? (
                            <Moon className="h-4 w-4 shrink-0 text-[#d97706]" aria-hidden="true" />
                          ) : item.id === "act-copy" ? (
                            <Copy className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden="true" />
                          ) : item.id === "act-resume" ? (
                            <FileText className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                          ) : (
                            <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                          )
                        ) : (
                          <Command className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                        )}
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                            {item.label}
                          </div>
                          <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                            {item.group} · {item.hint}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)]">
          <span>Up/Down to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </dialog>
  );
}
