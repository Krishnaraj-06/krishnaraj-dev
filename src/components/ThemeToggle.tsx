"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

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

function spawnDemonTakeoverVeil() {
  if (typeof document === "undefined") return;
  const veil = document.createElement("div");
  veil.setAttribute("aria-hidden", "true");
  veil.className = "demon-takeover-veil";

  veil.innerHTML = `
    <div class="demon-sigil">
      <svg width="150" height="72" viewBox="0 0 150 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 36C31 20 29 9 36 4C37 15 44 24 53 29" stroke="#ef4444" stroke-width="3" stroke-linecap="round" opacity="0.85" />
        <path d="M110 36C119 20 121 9 114 4C113 15 106 24 97 29" stroke="#ef4444" stroke-width="3" stroke-linecap="round" opacity="0.85" />
        <path d="M37 40C47 36 59 40 65 48C56 51 45 48 37 40Z" fill="#ef4444" />
        <path d="M113 40C103 36 91 40 85 48C94 51 105 48 113 40Z" fill="#ef4444" />
        <circle cx="54" cy="44" r="2.2" fill="#ffd84d" />
        <circle cx="96" cy="44" r="2.2" fill="#ffd84d" />
      </svg>
      <div class="demon-ember demon-e1">✦</div>
      <div class="demon-ember demon-e2">✦</div>
      <div class="demon-ember demon-e3">·</div>
      <div class="demon-ember demon-e4">✦</div>
    </div>
  `;

  document.body.appendChild(veil);
  window.setTimeout(() => {
    veil.remove();
  }, 1050);
}

function spawnCuteThemeRipple(x: number, y: number, to: ThemeMode) {
  if (typeof document === "undefined") return;
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.className = "theme-burst-origin";
  host.style.transform = `translate3d(${x}px, ${y}px, 0)`;

  if (to === "dark") {
    const ring = document.createElement("span");
    ring.className = "theme-burst-ring";
    ring.style.borderColor = "#ef4444";
    host.appendChild(ring);

    ["✦", "·", "✦", "☾"].forEach((glyph, idx) => {
      const spark = document.createElement("span");
      spark.className = `theme-burst-spark theme-burst-s${idx + 1}`;
      spark.textContent = glyph;
      spark.style.color = ["#ef4444", "#a855f7", "#ffd84d", "#8db8ff"][idx];
      host.appendChild(spark);
    });

    spawnDemonTakeoverVeil();
  } else {
    const ring = document.createElement("span");
    ring.className = "theme-burst-ring";
    ring.style.borderColor = "#ffd84d";
    host.appendChild(ring);

    ["☀", "✦", "♥", "✦"].forEach((glyph, idx) => {
      const spark = document.createElement("span");
      spark.className = `theme-burst-spark theme-burst-s${idx + 1}`;
      spark.textContent = glyph;
      spark.style.color = ["#f59e0b", "#ff7a45", "#f5a9cb", "#ffd84d"][idx];
      host.appendChild(spark);
    });
  }

  document.body.appendChild(host);
  window.setTimeout(() => {
    host.remove();
  }, 850);
}

export function toggleColorSchemeWithRipple(origin?: { x: number; y: number }) {
  const current = getThemeSnapshot();
  const next: ThemeMode = current === "light" ? "dark" : "light";
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;

  const applyScheme = () => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (meta) meta.content = next;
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
    }
  };

  if (!document.startViewTransition || prefersReduced) {
    applyScheme();
    return;
  }

  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(applyScheme);

  transition.ready
    .then(() => {
      if (next === "dark") {
        // Light -> Dark: Clawed shadow tendrils creeping down across the page like darkness taking over
        document.documentElement.animate(
          {
            clipPath: [
              "polygon(0% 0%, 100% 0%, 100% 0%, 88% 5%, 76% 0%, 64% 7%, 50% 0%, 36% 8%, 24% 0%, 12% 6%, 0% 0%)",
              "polygon(0% 0%, 100% 0%, 100% 34%, 88% 58%, 76% 28%, 64% 68%, 50% 30%, 36% 65%, 24% 26%, 12% 56%, 0% 38%)",
              "polygon(0% 0%, 100% 0%, 100% 82%, 88% 106%, 76% 78%, 64% 114%, 50% 80%, 36% 112%, 24% 76%, 12% 104%, 0% 86%)",
              "polygon(0% 0%, 100% 0%, 100% 100%, 88% 100%, 76% 100%, 64% 100%, 50% 100%, 36% 100%, 24% 100%, 12% 100%, 0% 100%)",
            ],
          },
          {
            duration: 820,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      } else {
        // Dark -> Light: Bright warm radial sunburst iris banishing the dark
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      }
    })
    .catch(() => {
      // Ignore aborted transition cleanly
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
