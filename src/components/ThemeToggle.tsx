"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import {
  easeSymbioteExpand,
  easeSymbioteRetract,
  type SymbioteDetail,
} from "@/components/SymbioteCanvas";

export type ThemeMode = "light" | "dark";

const subscribeTheme = (callback: () => void) => {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  const observer = new MutationObserver(callback);
  if (meta) {
    observer.observe(meta, { attributes: true, attributeFilter: ["content"] });
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key !== "portfolio-theme") return;
    if (meta && (e.newValue === "dark" || e.newValue === "light")) {
      meta.content = e.newValue;
    }
    callback();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
};

export const getThemeSnapshot = (): ThemeMode => {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  return meta?.content === "dark" ? "dark" : "light";
};

export function useThemeMode(): ThemeMode {
  return useSyncExternalStore<ThemeMode>(
    subscribeTheme,
    getThemeSnapshot,
    () => "light"
  );
}

function spawnCuteThemeRipple(x: number, y: number, to: ThemeMode) {
  if (typeof document === "undefined") return;
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.className = "theme-burst-origin";
  host.style.transform = `translate3d(${x}px, ${y}px, 0)`;

  const ring = document.createElement("span");
  ring.className = "theme-burst-ring";
  ring.style.borderColor = to === "dark" ? "#ef4444" : "#ffd84d";
  host.appendChild(ring);

  const glyphs = to === "dark" ? ["✦", "·", "✦", "☾"] : ["☀", "✦", "♥", "✦"];
  const colors =
    to === "dark"
      ? ["#ef4444", "#a855f7", "#ffd84d", "#8db8ff"]
      : ["#f59e0b", "#ff7a45", "#f5a9cb", "#ffd84d"];

  glyphs.forEach((glyph, idx) => {
    const spark = document.createElement("span");
    spark.className = `theme-burst-spark theme-burst-s${idx + 1}`;
    spark.textContent = glyph;
    spark.style.color = colors[idx];
    host.appendChild(spark);
  });

  document.body.appendChild(host);
  window.setTimeout(() => {
    host.remove();
  }, 850);
}

let activeTransitionToken = 0;

export function toggleColorSchemeWithRipple(origin?: { x: number; y: number }) {
  const current = getThemeSnapshot();
  const next: ThemeMode = current === "light" ? "dark" : "light";
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  const duration = next === "dark" ? 1450 : 1300;
  const token = ++activeTransitionToken;

  const applyScheme = () => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (meta) meta.content = next;
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(
      new CustomEvent("portfolio-theme-switch", { detail: { to: next, x, y } })
    );
    if (!prefersReduced) {
      spawnCuteThemeRipple(x, y, next);
      window.dispatchEvent(new CustomEvent("portfolio-symbiote-prep"));
    }
  };

  if (!document.startViewTransition || prefersReduced) {
    applyScheme();
    return;
  }

  document.documentElement.dataset.vtDir = next;
  const transition = document.startViewTransition(applyScheme);

  const steps = 36;
  const clipFrames: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    const r =
      next === "dark"
        ? maxRadius * easeSymbioteExpand(p)
        : maxRadius * (1 - easeSymbioteRetract(p));
    clipFrames.push(`circle(${r.toFixed(1)}px at ${x}px ${y}px)`);
  }

  transition.ready
    .then(() => {
      window.dispatchEvent(
        new CustomEvent<SymbioteDetail>("portfolio-symbiote-start", {
          detail: { to: next, x, y, maxRadius, duration },
        })
      );
      document.documentElement.animate(
        { clipPath: clipFrames },
        {
          duration,
          easing: "linear",
          fill: "forwards",
          pseudoElement:
            next === "dark"
              ? "::view-transition-new(root)"
              : "::view-transition-old(root)",
        }
      );
    })
    .catch(() => {
      // Ignore aborted transition cleanly
    });

  transition.finished
    .catch(() => {
      // Ignore aborted transition cleanly
    })
    .finally(() => {
      if (activeTransitionToken === token) {
        delete document.documentElement.dataset.vtDir;
      }
    });
}

export function ThemeToggle() {
  const theme = useThemeMode();

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const y = event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
    toggleColorSchemeWithRipple({ x, y });
  };

  const label =
    theme === "light" ? "Switch to dark theme" : "Switch to light theme";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-xs transition-colors hover:border-[var(--border-strong)]"
    >
      {theme === "dark" ? (
        <>
          <Sun className="theme-icon-pop h-3.5 w-3.5 text-[#f59e0b]" aria-hidden="true" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="theme-icon-pop h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
}
