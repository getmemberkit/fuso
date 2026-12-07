# @getmemberkit/fuso

Countries and time zones for pickers, in Portuguese, English, Spanish and French.

- **Brazil done right:** all 16 Brazilian time zones, with names people look for ("São Paulo, Brasília", "Fernando de Noronha").
- **Real names:** "Londres" and "Lisboa" in Portuguese, from Unicode's CLDR.
- **Right all year:** GMT offsets follow daylight saving.
- **Small:** no dependencies. Works in React Native (Hermes), browsers and Node.

```bash
npm install @getmemberkit/fuso
```

## Countries

```ts
import { countries, findCountry, flag } from '@getmemberkit/fuso/countries'

countries('pt-BR', { first: ['BR', 'PT'] })
// [{ code: 'BR', name: 'Brasil', dial: '55' }, { code: 'PT', … }, { code: 'AF', name: 'Afeganistão', … }, …]

findCountry('DE', 'fr') // { code: 'DE', name: 'Allemagne', dial: '49' }
flag('BR') // 🇧🇷
```

`dial` is the country's calling code. Formatting and checking phone numbers is a job for a library like [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js), which takes the same country codes.

## Time zones

```ts
import { findTimeZone, formatOffset, offsetAt, timeZones } from '@getmemberkit/fuso/time-zones'

timeZones('pt-BR') // 152 zones, west to east
findTimeZone('Europe/London', 'pt-BR')
// { id: 'Europe/London', city: 'Londres', region: 'europe', regionName: 'Europa', offset: 0 }

formatOffset(-180) // "GMT−3"
offsetAt('Africa/Luanda') // 60, for any IANA name
```

The list is every Brazilian zone plus the ones Rails offers (`ActiveSupport::TimeZone`). Brazil is a region of its own (`region: 'brazil'`), so a picker can show it first. Offsets are for now; pass a date as the last argument for another moment.

Offsets come from the device's clock data. A zone that had no daylight saving when the package was released uses a fixed offset until the next release.

## Development

`pnpm generate` rewrites the data from CLDR. `scripts/generate.mjs` says how to add a country or a zone.

## License

MIT. The names come from [Unicode CLDR](https://cldr.unicode.org), under the [Unicode License](LICENSE-UNICODE).
