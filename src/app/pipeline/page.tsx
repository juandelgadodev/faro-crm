"use client";

import Link from "next/link";
import { useState } from "react";
import { useCrm, usePreferences } from "@/components/hooks";
import { money } from "@/lib/format";
import { byStage, sum } from "@/lib/pipeline";
import { STAGES, type Stage } from "@/lib/types";

export default function PipelinePage() {
  const { state, dispatch } = useCrm();
  const { t, lang } = usePreferences();
  const [over, setOver] = useState<Stage | null>(null);
  const groups = byStage(state.deals);

  return (
    <>
      <h1>{t("pipeline")}</h1>
      <section className="board">
        {STAGES.map((stage) => (
          <div
            key={stage}
            className={over === stage ? "column over" : "column"}
            onDragOver={(event) => {
              event.preventDefault();
              setOver(stage);
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(event) => {
              event.preventDefault();
              setOver(null);
              dispatch({ type: "moveDeal", dealId: event.dataTransfer.getData("text/plain"), stage });
            }}
          >
            <h2>
              {t(stage)} <span className="muted">{money(sum(groups[stage]), lang)}</span>
            </h2>
            {groups[stage].map((deal) => {
              const client = state.clients.find((item) => item.id === deal.clientId);
              return (
                <article key={deal.id} className="card deal" draggable onDragStart={(event) => event.dataTransfer.setData("text/plain", deal.id)}>
                  <p className="strong">{deal.title}</p>
                  {client ? <Link href={`/clients/${client.id}`}>{client.name}</Link> : null}
                  <p className="muted">{money(deal.value, lang)}</p>
                  {/* Keyboard and touch alternative to drag and drop. */}
                  <select value={deal.stage} aria-label={`${t("moveTo")}: ${deal.title}`} onChange={(event) => dispatch({ type: "moveDeal", dealId: deal.id, stage: event.target.value as Stage })}>
                    {STAGES.map((option) => (
                      <option key={option} value={option}>
                        {t(option)}
                      </option>
                    ))}
                  </select>
                </article>
              );
            })}
            {groups[stage].length === 0 ? <p className="muted">{t("empty")}</p> : null}
          </div>
        ))}
      </section>
    </>
  );
}
