/**
 * Calculates a new fractional position for a dragged task based on its neighbors.
 * - No prev: returns next / 2 (insert before first)
 * - No next: returns prev + 1 (insert after last)
 * - Both: returns (prev + next) / 2 (insert between)
 * - Neither: returns 1 (empty list fallback)
 */
export const calcNewPosition = (
  prev: number | undefined,
  next: number | undefined,
): number => {
  if (prev === undefined && next !== undefined) return next > 0 ? next / 2 : next - 0.5
  if (next === undefined && prev !== undefined) return prev + 1
  if (prev !== undefined && next !== undefined) return (prev + next) / 2
  return 1
}

/**
 * Moves an element in an array from one index to another, returning a new array.
 */
export const moveItem = <T>(arr: T[], from: number, to: number): T[] => {
  const result = [...arr]
  result.splice(to, 0, result.splice(from, 1)[0])
  return result
}
