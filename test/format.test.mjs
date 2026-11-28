import assert from 'node:assert/strict'
import { test } from 'node:test'
import { seededRandom, statusTone, toCsv } from '../src/lib/format.ts'

test('CSV export escapes formulas and quotes cells', () => {
  const csv = toCsv([{ memberCode: '=1+1', name: 'Ada, "Ace"' }], ['memberCode', 'name'])

  assert.equal(csv, 'Member Code,Name\n\'=1+1,"Ada, ""Ace"""')
})

test('seededRandom produces repeatable sequences', () => {
  const first = seededRandom(8675309)
  const second = seededRandom(8675309)

  assert.deepEqual([first(), first(), first()], [second(), second(), second()])
})

test('statusTone classifies active and suspended records', () => {
  assert.equal(statusTone('Active'), 'ok')
  assert.equal(statusTone('Suspended'), 'danger')
})
