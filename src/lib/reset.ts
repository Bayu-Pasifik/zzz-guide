const HOUR = 3_600_000
const DAY = 24 * HOUR

/** Geser waktu ke "jam dinding" server, dikurangi jam reset, agar tanggal UTC hasilnya = hari game. */
function shifted(now: Date, offsetHours: number, resetHour: number) {
  return new Date(now.getTime() + (offsetHours - resetHour) * HOUR)
}

/** Kunci hari game, mis. "2026-12-05". Berganti tepat pada jam reset server. */
export function dayKey(now: Date, offsetHours: number, resetHour: number) {
  return shifted(now, offsetHours, resetHour).toISOString().slice(0, 10)
}

/** Kunci pekan game: tanggal Senin pekan itu, mis. "W2026-11-30". Berganti Senin pada jam reset. */
export function weekKey(now: Date, offsetHours: number, resetHour: number) {
  const d = shifted(now, offsetHours, resetHour)
  const sinceMonday = (d.getUTCDay() + 6) % 7
  return 'W' + new Date(d.getTime() - sinceMonday * DAY).toISOString().slice(0, 10)
}

/** Milidetik sampai reset harian berikutnya. */
export function msUntilDailyReset(now: Date, offsetHours: number, resetHour: number) {
  const d = shifted(now, offsetHours, resetHour)
  const nextMidnight = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1)
  return nextMidnight - d.getTime()
}

export function formatDuration(ms: number) {
  const m = Math.max(0, Math.floor(ms / 60_000))
  return `${Math.floor(m / 60)} jam ${m % 60} menit`
}
