import { compareIn, nameIn, type Locale, type Names } from './locale'
import { TIME_ZONE_ROWS, type TimeZoneRow } from './time-zones-data'

export type { Locale }

/** Brazil stands apart from the Americas, so a picker can list its zones first. */
export type TimeZoneRegion =
  | 'africa'
  | 'americas'
  | 'asia'
  | 'atlantic'
  | 'australia'
  | 'brazil'
  | 'europe'
  | 'pacific'
  | 'utc'

export type TimeZone = {
  /** The IANA name: "America/Sao_Paulo". */
  id: string
  city: string
  region: TimeZoneRegion
  regionName: string
  /** Minutes from UTC on the date asked for, daylight saving included. */
  offset: number
}

const REGIONS: Record<TimeZoneRegion, Names> = {
  africa: ['África', 'Africa', 'África', 'Afrique'],
  americas: ['Américas', 'Americas', 'Américas', 'Amériques'],
  asia: ['Ásia', 'Asia', 'Asia', 'Asie'],
  atlantic: ['Atlântico', 'Atlantic', 'Atlántico', 'Atlantique'],
  australia: ['Austrália', 'Australia', 'Australia', 'Australie'],
  brazil: ['Brasil', 'Brazil', 'Brasil', 'Brésil'],
  europe: ['Europa', 'Europe', 'Europa', 'Europe'],
  pacific: ['Pacífico', 'Pacific', 'Pacífico', 'Pacifique'],
  utc: 'UTC',
}

// Making one takes a few milliseconds on Android; using it again is quick.
const clocks = new Map<string, Intl.DateTimeFormat>()

/**
 * A zone's minutes from UTC on a date, daylight saving included. Takes any IANA name the device
 * knows and throws a RangeError for others.
 */
export function offsetAt(id: string, date: Date = new Date()): number {
  let clock = clocks.get(id)
  if (!clock) {
    clock = new Intl.DateTimeFormat('en-US', {
      timeZone: id,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    })
    clocks.set(id, clock)
  }
  // Read off the zone's own clock, as Hermes doesn't promise `timeZoneName: 'longOffset'`.
  const [month, day, year, hour, minute] = (clock.format(date).match(/\d+/g) ?? []).map(Number)
  // Some engines write midnight as 24.
  const local = Date.UTC(year, month - 1, day, hour % 24, minute)
  return Math.round(local / 60_000) - Math.floor(date.getTime() / 60_000)
}

/** The minutes daylight saving adds on a date where `id`'s rules apply. */
function daylightSaving(id: string, date: Date) {
  const standard = TIME_ZONE_ROWS.find((row) => row[0] === id)?.[2] ?? 0
  try {
    return offsetAt(id, date) - standard || 0
  } catch {
    // A zone this device doesn't know: the standard offset is the best guess left.
    return 0
  }
}

const toTimeZone = ([id, region, standard, city]: TimeZoneRow, locale: Locale, saving: number): TimeZone => ({
  id,
  city: nameIn(city, locale),
  region,
  regionName: nameIn(REGIONS[region], locale),
  offset: standard + saving,
})

/**
 * The time zones for a picker, west to east: every Brazilian one, and the world list Rails uses
 * (ActiveSupport::TimeZone). Offsets are for `date`, now by default.
 */
export function timeZones(locale: Locale, date: Date = new Date()): TimeZone[] {
  // Zones with the same daylight saving rules share one lookup: 8 in place of 152.
  const savings = new Map<string, number>()
  const savingOf = (rules: string | undefined) => {
    if (!rules) return 0
    if (!savings.has(rules)) savings.set(rules, daylightSaving(rules, date))
    return savings.get(rules)!
  }
  const compare = compareIn(locale)
  return TIME_ZONE_ROWS.map((row) => toTimeZone(row, locale, savingOf(row[4]))).sort(
    (a, b) => a.offset - b.offset || compare(a.city, b.city),
  )
}

/** The time zone with this IANA name, or undefined when the list doesn't have it. */
export function findTimeZone(
  id: string | null | undefined,
  locale: Locale,
  date: Date = new Date(),
): TimeZone | undefined {
  const row = TIME_ZONE_ROWS.find((zone) => zone[0] === id)
  return row && toTimeZone(row, locale, row[4] ? daylightSaving(row[4], date) : 0)
}

/** "GMT−3" from -180, "GMT+5:45" from 345. */
export function formatOffset(minutes: number): string {
  const total = Math.abs(minutes)
  const rest = total % 60
  return `GMT${minutes < 0 ? '−' : '+'}${Math.floor(total / 60)}${rest ? `:${String(rest).padStart(2, '0')}` : ''}`
}
