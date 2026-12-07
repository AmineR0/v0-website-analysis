export function minimumNational(regional: number, first: number, second: number) {
  const contribution = regional / 4 + (first + second) / 8
  // Round up to an attainable hundredth, allowing for floating-point noise.
  return Math.max(0, Math.ceil((10 - contribution) * 200 - 1e-9) / 100)
}
