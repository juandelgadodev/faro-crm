import { reducer, type Action } from "./reducer";
import { seed } from "./seed";
import type { CrmState } from "./types";

export const STORAGE_KEY = "faro-crm:v1";

type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

function read(storage: KeyValueStorage | null): CrmState {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return seed;
    const data = JSON.parse(raw) as Partial<CrmState>;
    const complete = Array.isArray(data.clients) && Array.isArray(data.deals) && Array.isArray(data.tasks);
    return complete ? (data as CrmState) : seed;
  } catch {
    return seed;
  }
}

/**
 * Small external store. The UI only knows `subscribe`, `getSnapshot` and `dispatch`,
 * so replacing the browser storage with an API does not touch the components.
 */
export function createStore(getStorage: () => KeyValueStorage | null) {
  let state: CrmState | null = null;
  const listeners = new Set<() => void>();

  const getSnapshot = (): CrmState => (state ??= read(getStorage()));

  return {
    getSnapshot,
    getServerSnapshot: (): CrmState => seed,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    dispatch(action: Action) {
      const next = reducer(getSnapshot(), action);
      if (next === state) return;
      state = next;
      try {
        getStorage()?.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be full or blocked: the session keeps working in memory.
      }
      listeners.forEach((listener) => listener());
    },
  };
}

export const crmStore = createStore(() => (typeof window === "undefined" ? null : window.localStorage));
