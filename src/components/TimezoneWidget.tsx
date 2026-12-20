"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export function TimezoneWidget() {
  const [times, setTimes] = useState<{ ist: string; local: string; zone: string }>({
    ist: "--:-- IST",
    local: "--:--",
    zone: "Local",
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const ist = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(now);
      const local = new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(now);
      const zone =
        Intl.DateTimeFormat().resolvedOptions().timeZone?.split("/").pop()?.replace(/_/g, " ") ||
        "Your time";
      setTimes({ ist: `${ist} IST`, local, zone });
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-sm font-bold text-[var(--text-primary)]">
              Mumbai, India · Remote Friendly
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
              Async-first engineering across US / EU / APAC hours
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 font-[family-name:var(--font-mono)] text-xs">
          <div className="rounded-xl bg-[var(--bg-elevated)] px-3 py-1.5">
            <span className="text-[var(--text-muted)]">My time: </span>
            <strong className="text-[var(--text-primary)]">{times.ist}</strong>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] px-3 py-1.5">
            <span className="text-[var(--text-muted)]">{times.zone}: </span>
            <strong className="text-[var(--text-primary)]">{times.local}</strong>
          </div>
        </div>
      </div>

      {/* 24-hour Visual Overlap Bar */}
      <div className="mt-5">
        <div className="flex justify-between font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)]">
          <span>00:00</span>
          <span>09:00 IST (Core Work Window)</span>
          <span>23:00</span>
        </div>
        <div className="relative mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-[37%] w-[52%] rounded-full bg-gradient-to-r from-[#2563eb] to-[#10b981]"
          />
        </div>
      </div>
    </div>
  );
}
