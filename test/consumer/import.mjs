import assert from 'node:assert/strict'

import { findCountry, findTimeZone } from '@getmemberkit/fuso'
import { flag } from '@getmemberkit/fuso/countries'
import { timeZones } from '@getmemberkit/fuso/time-zones'

assert.equal(findCountry('DE', 'pt-BR').name, 'Alemanha')
assert.equal(findTimeZone('Europe/Lisbon', 'pt-BR').city, 'Lisboa')
assert.equal(flag('BR'), '🇧🇷')
assert.equal(timeZones('en').length, 152)
