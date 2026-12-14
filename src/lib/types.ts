export const STAGES = ["lead", "contacted", "proposal", "won", "lost"] as const;
export type Stage = (typeof STAGES)[number];

export type ClientStatus = "active" | "prospect" | "inactive";

export interface Note {
  id: string;
  text: string;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  city: string;
  status: ClientStatus;
  notes: Note[];
}

export interface Deal {
  id: string;
  clientId: string;
  title: string;
  value: number;
  stage: Stage;
}

export interface Task {
  id: string;
  clientId: string;
  title: string;
  dueDate: string;
  done: boolean;
}

export interface CrmState {
  clients: Client[];
  deals: Deal[];
  tasks: Task[];
}
