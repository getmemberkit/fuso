import { countries, type CountryCode, type TimeZone } from '@getmemberkit/fuso'
import { findCountry } from '@getmemberkit/fuso/countries'
import { timeZones } from '@getmemberkit/fuso/time-zones'

export const code: CountryCode = countries('pt-BR', { first: ['BR'] })[0].code
export const zones: TimeZone[] = timeZones('es')
export const name: string | undefined = findCountry('FR', 'fr')?.name

// @ts-expect-error: not a country
export const wrong: CountryCode = 'ZZ'
