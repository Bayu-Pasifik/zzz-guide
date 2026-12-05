import { dayKey, formatDuration, msUntilDailyReset, weekKey } from './reset'

// Server Asia (UTC+8), reset 04:00 waktu server = 20:00 UTC hari sebelumnya.
const at = (iso: string) => new Date(iso)

test('hari berganti tepat pada jam reset server', () => {
  expect(dayKey(at('2026-12-05T19:59:00Z'), 8, 4)).toBe('2026-12-05')
  expect(dayKey(at('2026-12-05T20:00:00Z'), 8, 4)).toBe('2026-12-06')
})

test('jam reset 5 menggeser batas satu jam', () => {
  expect(dayKey(at('2026-12-05T20:00:00Z'), 8, 5)).toBe('2026-12-05')
  expect(dayKey(at('2026-12-05T21:00:00Z'), 8, 5)).toBe('2026-12-06')
})

test('zona waktu Amerika (UTC-5) berbeda dari Asia untuk instan yang sama', () => {
  const t = at('2026-12-05T08:00:00Z')
  expect(dayKey(t, -5, 4)).toBe('2026-12-04')
  expect(dayKey(t, 8, 4)).toBe('2026-12-05')
})

test('pekan berganti Senin pada jam reset, bukan Minggu malam', () => {
  // 2026-12-07 adalah Senin. Reset Senin 04:00 UTC+8 = Minggu 20:00 UTC.
  expect(weekKey(at('2026-12-06T19:59:00Z'), 8, 4)).toBe('W2026-11-30')
  expect(weekKey(at('2026-12-06T20:00:00Z'), 8, 4)).toBe('W2026-12-07')
  expect(weekKey(at('2026-12-10T00:00:00Z'), 8, 4)).toBe('W2026-12-07')
})

test('hitung mundur ke reset berikutnya', () => {
  const ms = msUntilDailyReset(at('2026-12-05T19:00:00Z'), 8, 4)
  expect(ms).toBe(3_600_000)
  expect(formatDuration(ms)).toBe('1 jam 0 menit')
  expect(formatDuration(-5)).toBe('0 jam 0 menit')
})
