/**
 * 取大於B的A最小倍數
 *
 * @param a
 * @param b
 * @returns
 */
export function smallestMultipleGreater(a: number, b: number): number {
  if (a <= 0 || b < 0) {
    throw new Error('a 必須為正整數，b 必須為非負整數')
  }

  const multiple = Math.floor(b / a) + 1
  return multiple * a
}
