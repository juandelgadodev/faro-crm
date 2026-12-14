import { describe, expect, it } from "vitest";
import { reducer } from "@/lib/reducer";
import { seed } from "@/lib/seed";

const input = { name: "  Panadería Aurora ", contact: "Sara", email: "sara@aurora.example.com", phone: "", city: "Pereira" };

describe("reducer", () => {
  it("registers a valid client as a prospect, trimming the text", () => {
    const next = reducer(seed, { type: "addClient", id: "c9", input });
    expect(next.clients[0]).toMatchObject({ id: "c9", name: "Panadería Aurora", status: "prospect" });
    expect(seed.clients).toHaveLength(5);
  });

  it.each([
    { name: "A", email: "sara@aurora.example.com" },
    { name: "Aurora", email: "no-es-correo" },
  ])("ignores an invalid client: %o", (bad) => {
    expect(reducer(seed, { type: "addClient", id: "c9", input: { ...input, ...bad } })).toBe(seed);
  });

  it("moves a deal to another stage without touching the others", () => {
    const next = reducer(seed, { type: "moveDeal", dealId: "d4", stage: "won" });
    expect(next.deals.find((deal) => deal.id === "d4")?.stage).toBe("won");
    expect(next.deals.filter((deal) => deal.stage === "won")).toHaveLength(2);
  });

  it("rejects a deal without a positive value", () => {
    expect(reducer(seed, { type: "addDeal", id: "d9", clientId: "c1", title: "X", value: 0 })).toBe(seed);
  });

  it("toggles a task and resets to the initial data", () => {
    const next = reducer(seed, { type: "toggleTask", taskId: "t1" });
    expect(next.tasks[0]?.done).toBe(true);
    expect(reducer(next, { type: "reset" })).toEqual(seed);
  });
});
