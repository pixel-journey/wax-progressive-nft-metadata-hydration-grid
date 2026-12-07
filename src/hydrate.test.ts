import { describe, expect, it } from "vitest";
import { completenessBps, filledCount, isEmptyHydration, isFullyFilled, missing } from "./hydrate";

describe("missing fields", () => {
  it("treats a blank string as missing", () => {
    expect(missing(["name", "image"], { name: "Oak", image: "  " })).toEqual({
      ok: true,
      missing: ["image"],
    });
    expect(missing(["name", "image"], { name: "Oak" })).toEqual({
      ok: true,
      missing: ["image"],
    });
    const filled = missing(["name"], { name: "Oak" });
    expect(filled.ok && filled.missing).toEqual([]);
    expect(isFullyFilled(["name"], { name: "Oak" })).toEqual({ ok: true, complete: true });
    expect(isFullyFilled(["name", "image"], { name: "Oak" })).toEqual({
      ok: true,
      complete: false,
    });
    expect(isEmptyHydration(["name", "image"], {})).toEqual({ ok: true, empty: true });
    expect(isEmptyHydration(["name", "image"], { name: "Oak" })).toEqual({ ok: true, empty: false });
  });

  it("refuses empty or overlong required lists", () => {
    expect(missing([], {}).ok).toBe(false);
    const twentyOne = Array.from({ length: 21 }, (_, i) => `k${i}`);
    expect(missing(twentyOne, {}).ok).toBe(false);
  });

  it("refuses bad key shape", () => {
    expect(missing(["Name"], {}).ok).toBe(false);
    expect(missing(["1bad"], {}).ok).toBe(false);
    expect(missing([""], {}).ok).toBe(false);
  });

  it("refuses repeated required keys", () => {
    const dup = missing(["name", "name"], { name: "Oak" });
    expect(dup.ok).toBe(false);
    if (dup.ok) return;
    expect(dup.reason).toMatch(/repeated/);
  });

  it("lists every blank required key", () => {
    const result = missing(["name", "image", "rarity"], {
      name: "Oak",
      image: "",
      rarity: "   ",
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.missing).toEqual(["image", "rarity"]);
  });

  it("filledCount is 1 of 2 and completeness is 5000 bps", () => {
    expect(filledCount(["name", "image"], { name: "Oak" })).toEqual({
      ok: true,
      filled: 1,
      total: 2,
      missing: 1,
    });
    expect(completenessBps(["name", "image"], { name: "Oak" })).toEqual({
      ok: true,
      bps: 5000,
    });
    expect(completenessBps(["name"], { name: "Oak" })).toEqual({
      ok: true,
      bps: 10000,
    });
  });
});
