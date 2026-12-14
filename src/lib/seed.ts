import type { CrmState } from "./types";

/** Fictitious data. No real companies or people. */
export const seed: CrmState = {
  clients: [
    { id: "c1", name: "Café La Neblina", contact: "Laura Mejía", email: "laura@neblina.example.com", phone: "300 000 0001", city: "Bogotá", status: "active", notes: [{ id: "n1", text: "Prefiere reuniones en la mañana.", createdAt: "2026-11-03" }] },
    { id: "c2", name: "Ferretería El Roble", contact: "Andrés Pardo", email: "andres@elroble.example.com", phone: "300 000 0002", city: "Medellín", status: "active", notes: [] },
    { id: "c3", name: "Clínica Dental Sonríe", contact: "Paola Rincón", email: "paola@sonrie.example.com", phone: "300 000 0003", city: "Cali", status: "prospect", notes: [] },
    { id: "c4", name: "Transportes Cóndor", contact: "Miguel Suárez", email: "miguel@condor.example.com", phone: "300 000 0004", city: "Bogotá", status: "prospect", notes: [] },
    { id: "c5", name: "Academia Mosaico", contact: "Diana Torres", email: "diana@mosaico.example.com", phone: "300 000 0005", city: "Bucaramanga", status: "inactive", notes: [] },
  ],
  deals: [
    { id: "d1", clientId: "c1", title: "Sistema de pedidos", value: 2400, stage: "proposal" },
    { id: "d2", clientId: "c2", title: "Inventario en línea", value: 3800, stage: "won" },
    { id: "d3", clientId: "c3", title: "Agenda de citas", value: 1500, stage: "contacted" },
    { id: "d4", clientId: "c4", title: "Seguimiento de flota", value: 5200, stage: "lead" },
    { id: "d5", clientId: "c5", title: "Portal de estudiantes", value: 2900, stage: "lost" },
    { id: "d6", clientId: "c1", title: "Programa de fidelidad", value: 900, stage: "lead" },
  ],
  tasks: [
    { id: "t1", clientId: "c1", title: "Enviar propuesta revisada", dueDate: "2026-12-16", done: false },
    { id: "t2", clientId: "c3", title: "Agendar demostración", dueDate: "2026-12-18", done: false },
    { id: "t3", clientId: "c2", title: "Entregar manual de uso", dueDate: "2026-12-10", done: true },
    { id: "t4", clientId: "c4", title: "Llamada de diagnóstico", dueDate: "2026-12-22", done: false },
  ],
};
