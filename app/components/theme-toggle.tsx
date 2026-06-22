"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const storageKey = "elegance-theme";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "light";
  }

  const stored = window.localStorage.getItem(storageKey);
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("elegance-theme-change", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("elegance-theme-change", onStoreChange);
  };
}

function getSnapshot() {
  return getInitialTheme();
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${nextTheme} theme`}
      aria-pressed={theme === "dark"}
      onClick={() => {
        document.documentElement.dataset.theme = nextTheme;
        window.localStorage.setItem(storageKey, nextTheme);
        window.dispatchEvent(new Event("elegance-theme-change"));
      }}
    >
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
