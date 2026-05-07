import { describe, expect, test } from 'vitest'
import { myBuggyFunction } from './buggytest.svelte'

// Describe = group tests by (sub)-category
describe('Show that error reporting is buggy', () => {
  test('See that my error location/backtrace is plain wrong (and always the same)', () => {

    expect(myBuggyFunction({}, {}, {})).toBe(true)

  })

})
