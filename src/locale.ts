/** The languages names come in. Spanish is Spain's and Portuguese is Brazil's. */
export type Locale = 'pt-BR' | 'en' | 'es' | 'fr'

/** A name in pt-BR, en, es and fr, or once when it is the same in all of them. */
export type Names = string | [string, string, string, string]

const COLUMNS: Record<Locale, number> = { 'pt-BR': 0, en: 1, es: 2, fr: 3 }

export const nameIn = (names: Names, locale: Locale) => (typeof names === 'string' ? names : names[COLUMNS[locale]])

const collators = new Map<Locale, Intl.Collator>()

/**
 * Alphabetical order in a language, from one collator per language. On Android, Hermes makes a new
 * one on every localeCompare, which took over a second to sort the countries.
 */
export function compareIn(locale: Locale) {
  let collator = collators.get(locale)
  if (!collator) collators.set(locale, (collator = new Intl.Collator(locale)))
  return collator.compare
}
