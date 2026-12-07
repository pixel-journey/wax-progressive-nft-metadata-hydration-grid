import { describe, expect, it } from "vitest";
import { isEmptyHydration, isFullyFilled, isPartialHydration } from "./hydrate";

describe("isPartialHydration", () => {
  it("is true when one of two keys is filled", () => {
    const keys = ["name", "img"];
    expect(isPartialHydration(keys, { name: "pixal" })).toEqual({ ok: true, partial: true });
    expect(isEmptyHydration(keys, {})).toEqual({ ok: true, empty: true });
    expect(isFullyFilled(keys, { name: "pixal", img: "ipfs" })).toEqual({ ok: true, complete: true });
    expect(isPartialHydration(keys, { name: "pixal", img: "ipfs" })).toEqual({ ok: true, partial: false });
  });
});
