import { describe, expect, it } from "vitest";
import { isPartialHydration, requiredCount } from "./hydrate";

describe("requiredCount", () => {
  it("returns the validated required list length", () => {
    const required = ["name", "img", "rarity"];
    const have = { name: "pix", img: "" };
    expect(requiredCount(required, have)).toEqual({ ok: true, count: 3 });
    expect(isPartialHydration(required, have)).toEqual({ ok: true, partial: true });
  });
});
