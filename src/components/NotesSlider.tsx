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
                <span>{note.topic}</span>
                <span>{note.date}</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold leading-[1.1] tracking-tight">
                {note.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-85">
                {note.excerpt}
              </p>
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
