import { COUNTRY_ROWS, type CountryCode } from './countries-data'
import { compareIn, nameIn, type Locale } from './locale'

export type { CountryCode, Locale }

export type Country = {
  /** ISO 3166-1 alpha-2, plus AC, TA and XK, which have phone numbers of their own. */
  code: CountryCode
  name: string
  /** The calling code without its +: "55". Some countries share one. */
  dial: string
}

const lists = new Map<Locale, readonly Country[]>()

function alphabetical(locale: Locale) {
  let list = lists.get(locale)
  if (!list) {
    const compare = compareIn(locale)
    list = COUNTRY_ROWS.map(([code, dial, names]) => ({ code, dial, name: nameIn(names, locale) })).sort((a, b) =>
      compare(a.name, b.name),
    )
    lists.set(locale, list)
  }
  return list
}

/**
 * Every country, in alphabetical order for the language. `first` puts some at the top, in the order
 * given: `countries('pt-BR', { first: ['BR', 'PT'] })`.
 */
export function countries(locale: Locale, { first = [] }: { first?: readonly CountryCode[] } = {}): Country[] {
  const list = alphabetical(locale)
  return [
    ...first.flatMap((code) => list.filter((country) => country.code === code)),
    ...list.filter((country) => !first.includes(country.code)),
  ]
}

/** The country with this code, or undefined when there is none. */
export function findCountry(code: string | null | undefined, locale: Locale): Country | undefined {
  return alphabetical(locale).find((country) => country.code === code)
}

/** The flag emoji: 🇧🇷 from "BR". Windows shows the letters instead. */
export function flag(code: string): string {
  return String.fromCodePoint(...[...code.toUpperCase()].map((letter) => 0x1f1a5 + letter.charCodeAt(0)))
}
