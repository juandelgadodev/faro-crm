"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCrm, usePreferences } from "@/components/hooks";
import type { ClientStatus } from "@/lib/types";
import { validateClient, type ClientErrors, type ClientInput } from "@/lib/validation";

const EMPTY: ClientInput = { name: "", contact: "", email: "", phone: "", city: "" };
const FIELDS = ["name", "contact", "email", "phone", "city"] as const;
const STATUSES: ClientStatus[] = ["active", "prospect", "inactive"];

export default function ClientsPage() {
  const { state, dispatch } = useCrm();
  const { t } = usePreferences();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ClientStatus | "">("");
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState<ClientInput>(EMPTY);
  const [errors, setErrors] = useState<ClientErrors>({});

  const needle = query.trim().toLowerCase();
  const rows = state.clients.filter(
    (client) =>
      (!status || client.status === status) &&
      [client.name, client.contact, client.city].some((value) => value.toLowerCase().includes(needle)),
  );

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validateClient(input);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    dispatch({ type: "addClient", id: crypto.randomUUID(), input });
    setInput(EMPTY);
    setOpen(false);
  }

  return (
    <>
      <div className="heading">
        <h1>{t("clients")}</h1>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {t("newClient")}
        </button>
      </div>

      {open ? (
        <form className="card form" onSubmit={submit} noValidate>
          {FIELDS.map((field) => {
            const error = field === "name" || field === "email" ? errors[field] : undefined;
            return (
              <label key={field}>
                {t(field)}
                <input
                  type={field === "email" ? "email" : "text"}
                  value={input[field]}
                  aria-invalid={Boolean(error)}
                  onChange={(event) => setInput({ ...input, [field]: event.target.value })}
                />
                {error ? <span className="late">{t(error)}</span> : null}
              </label>
            );
          })}
          <button type="submit">{t("save")}</button>
        </form>
      ) : null}

      <div className="row filters">
        <input type="search" value={query} placeholder={t("search")} aria-label={t("search")} onChange={(event) => setQuery(event.target.value)} />
        <select value={status} aria-label={t("status")} onChange={(event) => setStatus(event.target.value as ClientStatus | "")}>
          <option value="">{t("allStatuses")}</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {t(option)}
            </option>
          ))}
        </select>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t("name")}</th>
              <th>{t("contact")}</th>
              <th>{t("city")}</th>
              <th>{t("status")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((client) => (
              <tr key={client.id}>
                <td>
                  <Link href={`/clients/${client.id}`}>{client.name}</Link>
                </td>
                <td>{client.contact}</td>
                <td>{client.city}</td>
                <td>
                  <span className={`badge ${client.status}`}>{t(client.status)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="muted">{t("noResults")}</p> : null}
      </div>
    </>
  );
}
