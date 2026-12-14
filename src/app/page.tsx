"use client";

import { TaskList } from "@/components/TaskList";
import { useCrm, usePreferences } from "@/components/hooks";
import { money, percent } from "@/lib/format";
import { byStage, metrics, sum } from "@/lib/pipeline";
import { STAGES } from "@/lib/types";

export default function DashboardPage() {
  const { state } = useCrm();
  const { t, lang } = usePreferences();
  const totals = metrics(state);
  const groups = byStage(state.deals);
  const max = Math.max(1, ...STAGES.map((stage) => sum(groups[stage])));
  const upcoming = state.tasks
    .filter((task) => !task.done)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const cards = [
    { label: t("openValue"), value: money(totals.openValue, lang) },
    { label: t("wonValue"), value: money(totals.wonValue, lang) },
    { label: t("winRate"), value: percent(totals.winRate, lang) },
    { label: t("activeClients"), value: String(totals.activeClients) },
    { label: t("pendingTasks"), value: String(totals.pendingTasks) },
  ];

  return (
    <>
      <h1>{t("dashboard")}</h1>
      <section className="grid kpis">
        {cards.map((card) => (
          <article key={card.label} className="card">
            <p className="muted">{card.label}</p>
            <p className="figure">{card.value}</p>
          </article>
        ))}
      </section>
      <section className="grid halves">
        <article className="card">
          <h2>{t("byStage")}</h2>
          <ul className="bars">
            {STAGES.map((stage) => (
              <li key={stage}>
                <span>{t(stage)}</span>
                <span className="track">
                  <span className={`fill ${stage}`} style={{ width: `${(sum(groups[stage]) / max) * 100}%` }} />
                </span>
                <span className="number">{money(sum(groups[stage]), lang)}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2>{t("upcoming")}</h2>
          <TaskList tasks={upcoming} />
        </article>
      </section>
    </>
  );
}
