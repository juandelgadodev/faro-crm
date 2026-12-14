import type { Lang } from "./i18n";

export type Theme = "light" | "dark";
export interface Preferences {
  lang: Lang;
  theme: Theme;
}

export const PREFERENCES_KEY = "faro-crm:preferences";

const initial: Preferences = { lang: "es", theme: "light" };
let current: Preferences | null = null;
const listeners = new Set<() => void>();

function read(): Preferences {
  try {
    const saved = JSON.parse(window.localStorage.getItem(PREFERENCES_KEY) ?? "{}") as Partial<Preferences>;
    const system: Theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return {
      lang: saved.lang === "en" ? "en" : "es",
      theme: saved.theme === "dark" || saved.theme === "light" ? saved.theme : system,
    };
  } catch {
    return initial;
  }
}

export const preferences = {
  getSnapshot: (): Preferences => (current ??= read()),
  getServerSnapshot: (): Preferences => initial,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  set(change: Partial<Preferences>) {
    current = { ...preferences.getSnapshot(), ...change };
    try {
      window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(current));
    } catch {
      // Preferences are optional: ignore a blocked storage.
    }
    listeners.forEach((listener) => listener());
  },
};
