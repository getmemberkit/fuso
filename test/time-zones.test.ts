import { describe, expect, it } from 'vitest'

import { findTimeZone, formatOffset, offsetAt, timeZones } from '../src'

const january = new Date('2027-01-15T13:30:45Z')
const july = new Date('2027-07-15T13:30:45Z')

describe('timeZones', () => {
  it('names cities and regions in the language asked for', () => {
    expect(findTimeZone('Europe/London', 'pt-BR', january)).toEqual({
      id: 'Europe/London',
      city: 'Londres',
      region: 'europe',
      regionName: 'Europa',
      offset: 0,
    })
    expect(findTimeZone('Europe/London', 'en')?.city).toBe('London')
    expect(findTimeZone('America/Sao_Paulo', 'fr')?.city).toBe('São Paulo, Brasília')
    expect(findTimeZone('Nowhere/City', 'en')).toBeUndefined()
  })

  it('goes west to east, with every Brazilian zone', () => {
    const offsets = timeZones('en').map((zone) => zone.offset)
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b))
    expect(timeZones('en').filter((zone) => zone.region === 'brazil')).toHaveLength(16)
  })

  it.each([january, new Date('2027-03-20T12:00:00Z'), july])("has each zone's own clock on %s", (date) => {
    expect(timeZones('en', date).filter((zone) => zone.offset !== offsetAt(zone.id, date))).toEqual([])
  })

  it('follows the date from one call to the next', () => {
    expect([january, july].map((date) => findTimeZone('Australia/Sydney', 'en', date)?.offset)).toEqual([660, 600])
  })
})

describe('offsetAt', () => {
  it('handles midnight, another day and any IANA name', () => {
    expect(offsetAt('America/Sao_Paulo', new Date('2026-01-15T03:00:00Z'))).toBe(-180)
    expect(offsetAt('Pacific/Auckland', new Date('2025-12-31T23:00:00Z'))).toBe(780)
    expect(offsetAt('Africa/Luanda', july)).toBe(60)
    expect(() => offsetAt('Nowhere/City')).toThrow(RangeError)
  })
})

it('formatOffset', () => {
  expect([-180, 0, 345, -210].map(formatOffset)).toEqual(['GMT−3', 'GMT+0', 'GMT+5:45', 'GMT−3:30'])
})
