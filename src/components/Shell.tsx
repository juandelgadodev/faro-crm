"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useCrm, usePreferences } from "./hooks";

const LINKS = [
  { href: "/", key: "dashboard" },
  { href: "/clients", key: "clients" },
  { href: "/pipeline", key: "pipeline" },
  { href: "/tasks", key: "tasks" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t, lang, theme, set } = usePreferences();
  const { dispatch } = useCrm();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
  }, [theme, lang]);

  return (
    <div className="shell">
      <aside className="sidebar">
        <p className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Faro CRM
        </p>
        <nav>
          {LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                {t(link.key)}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="content">
        <header className="topbar">
          <p className="muted">{t("demoNotice")}</p>
          <div className="row">
            <button type="button" className="ghost" onClick={() => dispatch({ type: "reset" })}>
              {t("reset")}
            </button>
            <div className="segmented" role="group" aria-label={t("language")}>
              {(["es", "en"] as const).map((option) => (
                <button key={option} type="button" aria-pressed={lang === option} onClick={() => set({ lang: option })}>
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="ghost icon" aria-label={t("themeToggle")} title={t("themeToggle")} onClick={() => set({ theme: theme === "dark" ? "light" : "dark" })}>
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
