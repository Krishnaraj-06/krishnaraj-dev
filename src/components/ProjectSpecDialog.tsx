"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Cpu, Layers, ShieldCheck, X } from "lucide-react";
import type { ProjectCardItem } from "@/data/portfolio";

interface ProjectSpecDialogProps {
  project: ProjectCardItem | null;
  onClose: () => void;
}

export function ProjectSpecDialog({ project, onClose }: ProjectSpecDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [copiedClone, setCopiedClone] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      queueMicrotask(() => {
        setActiveNodeIdx(0);
        setCopiedClone(false);
      });
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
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
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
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

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="project-spec-title"
      className="spec-dialog"
    >
      {project ? (
        <div className="max-h-[88dvh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]">
                <span>{project.tag}</span>
                <span>·</span>
                <span className="text-[var(--text-secondary)]">{project.period}</span>
              </div>
              <h1
                id="project-spec-title"
                className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                {project.name}
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {project.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close technical specification"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-canvas)] p-4 shadow-[3px_4px_0_var(--ink)]">
            <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Why It Was Built
            </div>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-[var(--text-primary)]">
              {project.purpose}
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-[var(--bg-elevated)] p-5">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                System Architecture
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
            </div>

            <div className="rounded-2xl bg-[var(--bg-elevated)] p-5">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#d97706]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Engineering Trade-Off Solved
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.challenge}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                Interactive Architecture Explorer · Click a stage
              </div>
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)]">
                Stage 0{activeNodeIdx + 1} / 0{project.pipelineNodes.length}
              </span>
            </div>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              {project.pipelineNodes.map((node, i) => {
                const isSelected = activeNodeIdx === i;
                return (
                  <div key={node.stage} className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveNodeIdx(i)}
                      style={
                        isSelected
                          ? { backgroundColor: project.tone, color: "#14140f" }
                          : undefined
                      }
                      className={`rounded-xl border px-3.5 py-2 text-left font-[family-name:var(--font-mono)] text-xs font-semibold transition-all ${
                        isSelected
                          ? "border-[#14140f] shadow-[2px_3px_0_#14140f]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:-translate-y-0.5 hover:border-[var(--ink)]"
                      }`}
                    >
                      <span className="mr-1.5 opacity-60">0{i + 1}</span>
                      {node.stage}
                    </button>
                    {i < project.pipelineNodes.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="hidden font-[family-name:var(--font-mono)] text-xs font-bold text-[var(--accent)] sm:inline"
                      >
                        -&gt;
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {project.pipelineNodes[activeNodeIdx] ? (
              <div className="mt-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-canvas)] p-4 shadow-[3px_4px_0_var(--ink)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--text-primary)]">
                    {project.pipelineNodes[activeNodeIdx].stage}
                  </span>
                  <span
                    className="rounded-full border border-[#14140f]/25 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#14140f]"
                    style={{ backgroundColor: project.tone }}
                  >
                    {project.pipelineNodes[activeNodeIdx].tech}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.pipelineNodes[activeNodeIdx].detail}
                </p>
                <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)]">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16a34a]" aria-hidden="true" />
                  <span>{project.pipelineNodes[activeNodeIdx].guard}</span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Code-Verified Metrics
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.verifiedMetrics.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(`git clone ${project.repoUrl}.git`);
                    setCopiedClone(true);
                    window.setTimeout(() => setCopiedClone(false), 2000);
                  } catch {
                    // Clipboard restricted
                  }
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--ink)]"
              >
                {copiedClone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden="true" />
                    Copied git clone
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy git clone
                  </>
                )}
              </button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chunk chunk-yellow inline-flex min-h-10 items-center gap-2 px-5 py-2 text-xs"
              >
                View Repository
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
