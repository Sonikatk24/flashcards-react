import test from 'node:test'
import assert from 'node:assert'
import { next } from '../src/logic.js'

test('next', () => {
  assert.strictEqual(next(2,3), 0)
})
