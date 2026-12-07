import { describe, expect, it } from 'vitest'

import { countries, findCountry, flag } from '../src'

describe('countries', () => {
  it('names each country in the language asked for', () => {
    const germany = (['pt-BR', 'en', 'es', 'fr'] as const).map((locale) => findCountry('DE', locale)?.name)
    expect(germany).toEqual(['Alemanha', 'Germany', 'Alemania', 'Allemagne'])
    expect(findCountry('BR', 'pt-BR')).toEqual({ code: 'BR', name: 'Brasil', dial: '55' })
    expect(findCountry('ZZ', 'en')).toBeUndefined()
  })

  it('sorts accents with their letter', () => {
    const names = countries('pt-BR').map((country) => country.name)
    expect(names.indexOf('África do Sul')).toBe(names.indexOf('Afeganistão') + 1)
  })

  it('puts the chosen ones first, without repeating them', () => {
    const list = countries('en', { first: ['BR', 'PT'] })
    expect(list.slice(0, 3).map((country) => country.code)).toEqual(['BR', 'PT', 'AF'])
    expect(list).toHaveLength(245)
    expect(new Set(list.map((country) => country.code)).size).toBe(245)
  })

  it('hands out a list the caller can change', () => {
    countries('en').pop()
    expect(countries('en')).toHaveLength(245)
  })

  it('has a name and a calling code for every country', () => {
    for (const { name, dial } of countries('fr')) {
      expect(name).toBeTruthy()
      expect(dial).toMatch(/^\d{1,3}$/)
    }
  })
})

it('flag makes the emoji', () => {
  expect(flag('BR')).toBe('🇧🇷')
  expect(flag('pt')).toBe('🇵🇹')
})
