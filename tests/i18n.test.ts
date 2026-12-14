import { describe, expect, it } from "vitest";
import { date, money } from "@/lib/format";
import { dictionaries } from "@/lib/i18n";

describe("texts and formats", () => {
  it("has no empty text in any language", () => {
    for (const dictionary of Object.values(dictionaries)) {
      for (const text of Object.values(dictionary)) expect(text.trim()).not.toBe("");
    }
  });

  it("formats money and dates without time zone drift", () => {
    expect(money(2400, "en")).toBe("$2,400");
    expect(date("2026-12-16", "en")).toBe("Dec 16, 2026");
  });
});
