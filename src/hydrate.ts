/**
 * Which required keys are missing or blank. Nothing is fetched.
 */

const KEY = /^[a-z][a-z0-9_]{0,31}$/;

export function missing(required: readonly string[], have: Readonly<Record<string, string>>): { ok: false; reason: string } | { ok: true; missing: string[] } {
  if (required.length < 1 || required.length > 20) return { ok: false, reason: "pass 1 to 20 keys" };
  const seen = new Set<string>();
  for (const key of required) {
    if (!KEY.test(key)) return { ok: false, reason: `${key} is not a field name` };
    if (seen.has(key)) return { ok: false, reason: `${key} is repeated` };
    seen.add(key);
  }
  const absent = required.filter((key) => {
    const value = have[key];
    return typeof value !== "string" || value.trim() === "";
  });
  return { ok: true, missing: absent };
}

/** How many required keys are present and non-blank. */
export function filledCount(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; filled: number; total: number; missing: number } {
  const row = missing(required, have);
  if (!row.ok) return row;
  const total = required.length;
  const miss = row.missing.length;
  return { ok: true, filled: total - miss, total, missing: miss };
}

/** Floor basis points of required keys filled (0–10000). */
export function completenessBps(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; bps: number } {
  const row = filledCount(required, have);
  if (!row.ok) return row;
  return { ok: true, bps: Math.floor((row.filled * 10_000) / row.total) };
}

/** True when every required key is present and non-blank. */
export function isFullyFilled(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; complete: boolean } {
  const row = missing(required, have);
  if (!row.ok) return row;
  return { ok: true, complete: row.missing.length === 0 };
}

/** True when no required key is filled (all missing or blank). */
export function isEmptyHydration(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; empty: boolean } {
  const row = filledCount(required, have);
  if (!row.ok) return row;
  return { ok: true, empty: row.filled === 0 };
}

/** True when some required keys are filled and some are still blank. */
export function isPartialHydration(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; partial: boolean } {
  const row = filledCount(required, have);
  if (!row.ok) return row;
  return { ok: true, partial: row.filled > 0 && row.missing > 0 };
}

/** How many keys are required (list length after validation). */
export function requiredCount(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; count: number } {
  const row = filledCount(required, have);
  if (!row.ok) return row;
  return { ok: true, count: row.total };
}

/** How many required keys are still missing or blank. */
export function missingCount(
  required: readonly string[],
  have: Readonly<Record<string, string>>
): { ok: false; reason: string } | { ok: true; count: number } {
  const row = filledCount(required, have);
  if (!row.ok) return row;
  return { ok: true, count: row.missing };
}
