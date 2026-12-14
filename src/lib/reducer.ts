import { seed } from "./seed";
import type { CrmState, Stage } from "./types";
import { validDeal, validateClient, type ClientInput } from "./validation";

export type Action =
  | { type: "addClient"; id: string; input: ClientInput }
  | { type: "addNote"; id: string; clientId: string; text: string; createdAt: string }
  | { type: "addDeal"; id: string; clientId: string; title: string; value: number }
  | { type: "moveDeal"; dealId: string; stage: Stage }
  | { type: "addTask"; id: string; clientId: string; title: string; dueDate: string }
  | { type: "toggleTask"; taskId: string }
  | { type: "reset" };

/** Pure state transitions. Invalid input leaves the state untouched. */
export function reducer(state: CrmState, action: Action): CrmState {
  switch (action.type) {
    case "addClient": {
      if (Object.keys(validateClient(action.input)).length > 0) return state;
      const { name, contact, email, phone, city } = action.input;
      const client = {
        id: action.id,
        name: name.trim(),
        contact: contact.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        status: "prospect" as const,
        notes: [],
      };
      return { ...state, clients: [client, ...state.clients] };
    }
    case "addNote": {
      const text = action.text.trim();
      if (!text) return state;
      return {
        ...state,
        clients: state.clients.map((client) =>
          client.id === action.clientId
            ? { ...client, notes: [{ id: action.id, text, createdAt: action.createdAt }, ...client.notes] }
            : client,
        ),
      };
    }
    case "addDeal": {
      if (!validDeal(action.title, action.value)) return state;
      const deal = { id: action.id, clientId: action.clientId, title: action.title.trim(), value: action.value, stage: "lead" as const };
      return { ...state, deals: [...state.deals, deal] };
    }
    case "moveDeal":
      return {
        ...state,
        deals: state.deals.map((deal) => (deal.id === action.dealId ? { ...deal, stage: action.stage } : deal)),
      };
    case "addTask": {
      const title = action.title.trim();
      if (!title || !action.dueDate) return state;
      const task = { id: action.id, clientId: action.clientId, title, dueDate: action.dueDate, done: false };
      return { ...state, tasks: [...state.tasks, task] };
    }
    case "toggleTask":
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.taskId ? { ...task, done: !task.done } : task)),
      };
    case "reset":
      return seed;
  }
}
