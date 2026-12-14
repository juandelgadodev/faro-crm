"use client";

import { useState, type FormEvent } from "react";
import { TaskList } from "@/components/TaskList";
import { useCrm, usePreferences } from "@/components/hooks";

export default function TasksPage() {
  const { state, dispatch } = useCrm();
  const { t } = usePreferences();
  const [clientId, setClientId] = useState("");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const sorted = [...state.tasks].sort((a, b) => Number(a.done) - Number(b.done) || a.dueDate.localeCompare(b.dueDate));

  function submit(event: FormEvent) {
    event.preventDefault();
    dispatch({ type: "addTask", id: crypto.randomUUID(), clientId, title, dueDate });
    setTitle("");
    setDueDate("");
  }

  return (
    <>
      <h1>{t("tasks")}</h1>
      <form className="card form" onSubmit={submit}>
        <label>
          {t("client")}
          <select required value={clientId} onChange={(event) => setClientId(event.target.value)}>
            <option value="" disabled>
              {t("client")}
            </option>
            {state.clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("title")}
          <input required value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>
          {t("dueDate")}
          <input required type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </label>
        <button type="submit">{t("addTask")}</button>
      </form>
      <div className="card">
        <TaskList tasks={sorted} />
      </div>
    </>
  );
}
