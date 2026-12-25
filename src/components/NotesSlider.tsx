"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { FIELD_NOTES, PROFILE, type FieldNote } from "@/data/portfolio";

export function NotesSlider() {
  const [activeNote, setActiveNote] = useState<FieldNote | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (activeNote) {
      if (!d.open) d.showModal();
    } else if (d.open) {
      d.close();
    }
  }, [activeNote]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      d.returnValue = "";
      setActiveNote(null);
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  return (
    <>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {FIELD_NOTES.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => setActiveNote(note)}
            style={{ backgroundColor: note.tone, color: "#14140f" }}
            className="flex min-h-[290px] w-[300px] shrink-0 snap-start flex-col justify-between rounded-[24px] border-2 border-[#14140f] p-6 text-left shadow-[3px_4px_0_#14140f] transition-transform duration-200 hover:-translate-y-1 sm:w-[330px]"
          >
            <div>
              <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] font-semibold">
                <span className="rounded-full border border-[#14140f]/20 bg-white/55 px-2.5 py-0.5">
                  {note.topic}
                </span>
                <span>{note.date}</span>
              </div>

              {/* Compact Visual Diagram Motif */}
              <div className="mt-4 flex h-16 items-center justify-center rounded-xl border border-[#14140f]/15 bg-white/45 px-3">
                {note.id === "advisory-locks" ? (
                  <svg viewBox="0 0 220 44" className="h-10 w-full" aria-hidden="true">
                    <rect x="6" y="10" width="52" height="24" rx="6" fill="#ffffff" stroke="#14140f" strokeWidth="1.8" />
                    <text x="32" y="25" textAnchor="middle" fontSize="9" fontWeight="700" fill="#14140f">Sync x2</text>
                    <path d="M62 22H88" stroke="#14140f" strokeWidth="1.8" strokeDasharray="3 2" />
                    <rect x="90" y="7" width="40" height="30" rx="8" fill="#14140f" />
                    <text x="110" y="25" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffd84d">LOCK</text>
                    <path d="M134 22H158" stroke="#14140f" strokeWidth="1.8" />
                    <rect x="160" y="10" width="54" height="24" rx="6" fill="#cdeb6a" stroke="#14140f" strokeWidth="1.8" />
                    <text x="187" y="25" textAnchor="middle" fontSize="9" fontWeight="700" fill="#14140f">Neo4j</text>
                  </svg>
                ) : note.id === "deterministic-llm" ? (
                  <svg viewBox="0 0 220 44" className="h-10 w-full" aria-hidden="true">
                    <rect x="6" y="10" width="50" height="24" rx="6" fill="#ffffff" stroke="#14140f" strokeWidth="1.8" />
                    <text x="31" y="25" textAnchor="middle" fontSize="9" fontWeight="700" fill="#14140f">LLM</text>
                    <path d="M60 22H84" stroke="#14140f" strokeWidth="1.8" />
                    <rect x="86" y="7" width="58" height="30" rx="8" fill="#ffd84d" stroke="#14140f" strokeWidth="1.8" />
                    <text x="115" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#14140f">33 Rules</text>
                    <path d="M148 22H166" stroke="#14140f" strokeWidth="1.8" />
                    <rect x="168" y="10" width="46" height="24" rx="6" fill="#14140f" />
                    <text x="191" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cdeb6a">HITL</text>
                  </svg>
                ) : (
                  <svg viewBox="0 0 220 44" className="h-10 w-full" aria-hidden="true">
                    <rect x="6" y="11" width="60" height="22" rx="6" fill="#ffffff" stroke="#14140f" strokeWidth="1.6" />
                    <text x="36" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#14140f">pgvector</text>
                    <rect x="74" y="11" width="58" height="22" rx="6" fill="#ffffff" stroke="#14140f" strokeWidth="1.6" />
                    <text x="103" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#14140f">PostGIS</text>
                    <path d="M136 22H154" stroke="#14140f" strokeWidth="1.8" />
                    <rect x="156" y="8" width="58" height="28" rx="8" fill="#14140f" />
                    <text x="185" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#f5a9cb">5-Signal</text>
                  </svg>
                )}
              </div>

              <h3 className="mt-4 text-xl font-bold leading-[1.15] tracking-tight">
                {note.title}
              </h3>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#14140f]/15 pt-3 text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5">
                Read it <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px]">
                {note.readTime}
              </span>
            </div>
          </button>
        ))}

        {/* Final "All Repositories" White Card matching adarshmotion.com note-all */}
        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[290px] w-[280px] shrink-0 snap-start flex-col justify-between rounded-[24px] border-2 border-[#14140f] bg-[var(--bg-surface)] p-6 text-left text-[var(--text-primary)] shadow-[3px_4px_0_#14140f] transition-transform duration-200 hover:-translate-y-1"
        >
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              ALL REPOSITORIES
            </div>
            <h3 className="mt-5 text-2xl font-bold leading-tight tracking-tight">
              Browse source code, tests &amp; README diagrams
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
            See them all on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </div>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="note-dialog-title"
        className="note-dialog"
      >
        {activeNote ? (
          <div className="max-h-[85dvh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[var(--accent)]">
                  {activeNote.topic} · {activeNote.date} · {activeNote.readTime}
                </div>
                <h1
                  id="note-dialog-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {activeNote.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setActiveNote(null)}
                autoFocus
                aria-label="Close note"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {activeNote.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex justify-end border-t border-[var(--border-subtle)] pt-4">
              <a
                href={activeNote.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chunk chunk-yellow inline-flex h-11 items-center gap-2 px-5 text-xs"
              >
                {activeNote.repoLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
