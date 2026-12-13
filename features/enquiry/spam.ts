/** Submissions faster than this are almost certainly automated. */
export const MIN_FILL_TIME_MS = 3_000
/** Forms left open longer than this are treated as stale, so timestamps can't be replayed. */
export const MAX_FILL_TIME_MS = 24 * 60 * 60 * 1000

export type SpamVerdict = { spam: false } | { spam: true; reason: "honeypot" | "too-fast" | "stale" | "links" }

export function checkSpam(
  input: { website?: string; startedAt: number; message: string },
  now: number = Date.now(),
): SpamVerdict {
  if (input.website && input.website.trim() !== "") return { spam: true, reason: "honeypot" }

  const elapsed = now - input.startedAt
  if (elapsed < MIN_FILL_TIME_MS) return { spam: true, reason: "too-fast" }
  if (elapsed > MAX_FILL_TIME_MS) return { spam: true, reason: "stale" }

  const links = input.message.match(/https?:\/\/|www\./gi)?.length ?? 0
  if (links > 2) return { spam: true, reason: "links" }

  return { spam: false }
}
