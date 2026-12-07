// SPDX-License-Identifier: AGPL-3.0-or-later
// Kalendertage als Text „JJJJ-MM-TT“ und als lokales Datum. Ohne Abhängigkeiten, damit
// tests/js/dates.test.mjs sie unter Node prüfen kann.

/**
 * „JJJJ-MM-TT“ als lokales Datum, ohne Zeitzonenverschiebung. setFullYear statt
 * new Date(y, m, d): Der Konstruktor deutet Jahre unter 100 als 19xx. Beim Tippen eines
 * Datums meldet der Browser das Jahr Ziffer für Ziffer (0002, 0020, 0202, 2027); ohne
 * verlustfreie Umwandlung sprang das Feld dabei auf 1902, und Datumseingaben waren unmöglich.
 */
export function parseDay(day) {
	const [y, m, d] = day.split('-').map(Number)
	const date = new Date(2000, 0, 1)
	date.setFullYear(y, m - 1, d)
	return date
}

/** Lokales Datum als „JJJJ-MM-TT“, Jahr immer vierstellig */
export function toDay(date) {
	const pad = (v, n = 2) => String(v).padStart(n, '0')
	return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/**
 * Ein vollständiger, sinnvoller Lagertag: „JJJJ-MM-TT“, gültiges Datum, Jahr 2000–2100.
 * Zwischenstände beim Tippen (0002-…) und Reste aus Version 0.17.1 („7-07-24“) fallen durch.
 */
export function isPlausibleDay(day) {
	if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) {
		return false
	}
	const year = Number(day.slice(0, 4))
	return year >= 2000 && year <= 2100 && toDay(parseDay(day)) === day
}
