import test from 'node:test'
import assert from 'node:assert/strict'
import { adviceFor, themeFor } from './helpers.js'

const make = (main, icon, feels, wind = 2) => ({
  weather: [{ main, icon }],
  main: { feels_like: feels },
  wind: { speed: wind },
})

test('cold weather means a jacket', () => {
  assert.equal(adviceFor(make('Clear', '01d', 5)).jacket, true)
})

test('warm weather means no jacket', () => {
  assert.equal(adviceFor(make('Clear', '01d', 22)).jacket, false)
})

test('rain adds an umbrella tip', () => {
  assert.deepEqual(adviceFor(make('Rain', '10d', 12)).tips, ['Bring an umbrella.'])
})

test('clear night gets the night theme', () => {
  assert.equal(themeFor(make('Clear', '01n', 5)), 'night')
})

test('no data falls back to sunny', () => {
  assert.equal(themeFor(null), 'sunny')
})
