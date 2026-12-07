import { describe, expect, it } from "vitest";
import { filledCount, isPartialHydration, missingCount } from "./hydrate";

describe("missingCount", () => {
  it("counts blank required keys", () => {
    const required = ["name", "img", "rarity"];
    const have = { name: "pixal", img: "", rarity: "common" };
    expect(filledCount(required, have)).toEqual({
      ok: true,
      filled: 2,
      total: 3,
      missing: 1,
    });
    expect(missingCount(required, have)).toEqual({ ok: true, count: 1 });
    expect(isPartialHydration(required, have)).toEqual({ ok: true, partial: true });
  });
});
