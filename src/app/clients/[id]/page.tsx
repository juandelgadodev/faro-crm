"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { TaskList } from "@/components/TaskList";
import { useCrm, usePreferences } from "@/components/hooks";
import { date, money } from "@/lib/format";

export default function ClientPage() {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useCrm();
  const { t, lang } = usePreferences();
  const [note, setNote] = useState("");
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  const client = state.clients.find((item) => item.id === id);
  if (!client) {
    return (
      <>
        <h1>{t("notFound")}</h1>
        <Link href="/clients">{t("back")}</Link>
      </>
    );
  }

  function addNote(event: FormEvent) {
    event.preventDefault();
    dispatch({ type: "addNote", id: crypto.randomUUID(), clientId: id, text: note, createdAt: new Date().toLocaleDateString("en-CA") });
    setNote("");
  }

  function addDeal(event: FormEvent) {
    event.preventDefault();
    dispatch({ type: "addDeal", id: crypto.randomUUID(), clientId: id, title, value: Number(value) });
    setTitle("");
    setValue("");
  }

  return (
    <>
      <Link href="/clients">← {t("back")}</Link>
      <div className="heading">
        <h1>{client.name}</h1>
        <span className={`badge ${client.status}`}>{t(client.status)}</span>
      </div>
      <p className="muted">{[client.contact, client.email, client.phone, client.city].filter(Boolean).join(" · ")}</p>

      <section className="grid thirds">
        <article className="card">
          <h2>{t("deals")}</h2>
          <ul className="list">
            {state.deals
              .filter((deal) => deal.clientId === id)
              .map((deal) => (
                <li key={deal.id}>
                  <span>{deal.title}</span>
                  <span className="muted">
                    {money(deal.value, lang)} · {t(deal.stage)}
                  </span>
                </li>
              ))}
          </ul>
          <form className="stack" onSubmit={addDeal}>
            <input required value={title} placeholder={t("title")} aria-label={t("title")} onChange={(event) => setTitle(event.target.value)} />
            <input required type="number" min="1" value={value} placeholder={t("value")} aria-label={t("value")} onChange={(event) => setValue(event.target.value)} />
            <button type="submit">{t("addDeal")}</button>
          </form>
        </article>

        <article className="card">
          <h2>{t("tasks")}</h2>
          <TaskList tasks={state.tasks.filter((task) => task.clientId === id)} showClient={false} />
        </article>

        <article className="card">
          <h2>{t("notes")}</h2>
          <ul className="list">
            {client.notes.map((item) => (
              <li key={item.id}>
                <span>{item.text}</span>
                <span className="muted">{date(item.createdAt, lang)}</span>
              </li>
            ))}
          </ul>
          <form className="stack" onSubmit={addNote}>
            <textarea required rows={3} value={note} placeholder={t("notePlaceholder")} aria-label={t("notePlaceholder")} onChange={(event) => setNote(event.target.value)} />
            <button type="submit">{t("addNote")}</button>
          </form>
        </article>
      </section>
    </>
  );
}
