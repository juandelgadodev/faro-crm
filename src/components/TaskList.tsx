"use client";

import Link from "next/link";
import { date } from "@/lib/format";
import type { Task } from "@/lib/types";
import { useCrm, usePreferences, useToday } from "./hooks";

export function TaskList({ tasks, showClient = true }: { tasks: Task[]; showClient?: boolean }) {
  const { state, dispatch } = useCrm();
  const { t, lang } = usePreferences();
  const today = useToday();

  if (tasks.length === 0) return <p className="muted">{t("empty")}</p>;

  return (
    <ul className="list">
      {tasks.map((task) => {
        const client = state.clients.find((item) => item.id === task.clientId);
        const late = !task.done && today !== "" && task.dueDate < today;
        return (
          <li key={task.id}>
            <label className="row">
              <input type="checkbox" checked={task.done} onChange={() => dispatch({ type: "toggleTask", taskId: task.id })} />
              <span className={task.done ? "done" : undefined}>{task.title}</span>
            </label>
            <span className="muted">
              {showClient && client ? (
                <>
                  <Link href={`/clients/${client.id}`}>{client.name}</Link> ·{" "}
                </>
              ) : null}
              {date(task.dueDate, lang)}
              {late ? <strong className="late"> · {t("overdue")}</strong> : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
