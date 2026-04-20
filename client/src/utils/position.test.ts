import { describe, it, expect } from 'vitest'
import { calcNewPosition, moveItem } from './position'

describe('calcNewPosition', () => {
  it('returns next / 2 when there is no previous item (insert before first)', () => {
    expect(calcNewPosition(undefined, 2)).toBe(1)
  })

  it('returns next / 2 for arbitrary next value with no prev', () => {
    expect(calcNewPosition(undefined, 10)).toBe(5)
  })

  it('returns prev + 1 when there is no next item (insert after last)', () => {
    expect(calcNewPosition(3, undefined)).toBe(4)
  })

  it('returns prev + 1 for arbitrary prev value with no next', () => {
    expect(calcNewPosition(7, undefined)).toBe(8)
  })

  it('returns fractional midpoint between two positions', () => {
    expect(calcNewPosition(1, 3)).toBe(2)
  })

  it('returns correct fractional value between non-integer positions', () => {
    expect(calcNewPosition(1, 2)).toBe(1.5)
  })

  it('returns nested fractional value for closely spaced positions', () => {
    expect(calcNewPosition(1, 1.5)).toBe(1.25)
  })

  it('returns 1 when both prev and next are undefined (empty list)', () => {
    expect(calcNewPosition(undefined, undefined)).toBe(1)
  })
})

describe('moveItem', () => {
  it('moves an item forward in the array', () => {
    expect(moveItem([1, 2, 3, 4], 0, 2)).toEqual([2, 3, 1, 4])
  })

  it('moves an item backward in the array', () => {
    expect(moveItem([1, 2, 3, 4], 3, 1)).toEqual([1, 4, 2, 3])
  })

  it('does not mutate the original array', () => {
    const original = [1, 2, 3]
    moveItem(original, 0, 2)
    expect(original).toEqual([1, 2, 3])
  })

  it('handles moving to same index', () => {
    expect(moveItem([1, 2, 3], 1, 1)).toEqual([1, 2, 3])
  })
})
