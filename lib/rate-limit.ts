import "server-only"

const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 5

const hits = new Map<string, { count: number; resetAt: number }>()

export function isRateLimited(key: string): boolean {
  const now = Date.now()
  const entry = hits.get(key)

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }

  entry.count++
  return entry.count > MAX_PER_WINDOW
}
