const assert = require('node:assert/strict')

const { findCountry, findTimeZone } = require('@getmemberkit/fuso')
const { flag } = require('@getmemberkit/fuso/countries')
const { timeZones } = require('@getmemberkit/fuso/time-zones')

assert.equal(findCountry('DE', 'pt-BR').name, 'Alemanha')
assert.equal(findTimeZone('Europe/Lisbon', 'pt-BR').city, 'Lisboa')
assert.equal(flag('BR'), '🇧🇷')
assert.equal(timeZones('en').length, 152)
