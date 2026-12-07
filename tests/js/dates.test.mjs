// SPDX-License-Identifier: AGPL-3.0-or-later
// npm test
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isPlausibleDay, parseDay, toDay } from '../../src/dates.js'

test('Tage überstehen die Umwandlung unverändert', () => {
	for (const day of ['2027-07-24', '2026-12-31', '2028-02-29', '1999-01-01']) {
		assert.equal(toDay(parseDay(day)), day)
	}
})

// Rückmeldung aus dem Test: Getippte Daten wurden zerstört. Der Browser meldet beim Tippen
// des Jahres Zwischenstände; jeder muss die Umwandlung überstehen, sonst springt das Feld.
test('Zwischenstände beim Tippen des Jahres bleiben erhalten', () => {
	for (const day of ['0002-08-01', '0020-08-01', '0202-08-01', '2027-08-01']) {
		assert.equal(toDay(parseDay(day)), day)
	}
	assert.equal(parseDay('0002-08-01').getFullYear(), 2)
})

test('Jahr immer vierstellig, Monat und Tag zweistellig', () => {
	const date = new Date(2000, 0, 1)
	date.setFullYear(7, 0, 5)
	assert.equal(toDay(date), '0007-01-05')
})

// Rückmeldung aus dem Test: Ein alter Entwurf mit „7-07-24“ ließ den Assistenten nicht weiter.
test('Nur vollständige Lagertage gelten als plausibel', () => {
	for (const day of ['2027-07-24', '2028-02-29', '2000-01-01', '2100-12-31']) {
		assert.equal(isPlausibleDay(day), true, day)
	}
	for (const day of ['7-07-24', '0007-07-24', '0202-08-01', '1907-07-24', '2101-01-01', '2027-02-30', '2027-13-01', '', null, undefined, 20270724]) {
		assert.equal(isPlausibleDay(day), false, String(day))
	}
})
