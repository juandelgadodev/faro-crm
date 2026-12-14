import { describe, expect, it } from "vitest";
import { byStage, metrics, winRate } from "@/lib/pipeline";
import { seed } from "@/lib/seed";

describe("pipeline", () => {
  it("adds up open and won value", () => {
    const totals = metrics(seed);
    expect(totals.openValue).toBe(2400 + 1500 + 5200 + 900);
    expect(totals.wonValue).toBe(3800);
  });

  it("computes the win rate over closed deals only", () => {
    expect(winRate(seed.deals)).toBe(0.5);
    expect(winRate([])).toBe(0);
  });

  it("keeps every deal in exactly one stage", () => {
    const grouped = Object.values(byStage(seed.deals)).flat();
    expect(grouped).toHaveLength(seed.deals.length);
  });
});
