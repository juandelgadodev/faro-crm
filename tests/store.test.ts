import { describe, expect, it, vi } from "vitest";
import { seed } from "@/lib/seed";
import { STORAGE_KEY, createStore } from "@/lib/store";

function memory(initial?: string) {
  const data = new Map<string, string>(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => void data.set(key, value) };
}

describe("store", () => {
  it("saves changes and notifies subscribers", () => {
    const storage = memory();
    const store = createStore(() => storage);
    const listener = vi.fn();
    store.subscribe(listener);
    store.dispatch({ type: "toggleTask", taskId: "t1" });
    expect(listener).toHaveBeenCalledOnce();
    expect(createStore(() => storage).getSnapshot().tasks[0]?.done).toBe(true);
  });

  it.each(["{not json", '{"clients":1}'])("falls back to the initial data when storage holds %s", (raw) => {
    expect(createStore(() => memory(raw)).getSnapshot()).toEqual(seed);
  });

  it("keeps working when storage is blocked", () => {
    const store = createStore(() => ({
      getItem: () => null,
      setItem: () => {
        throw new Error("blocked");
      },
    }));
    store.dispatch({ type: "toggleTask", taskId: "t1" });
    expect(store.getSnapshot().tasks[0]?.done).toBe(true);
  });
});
