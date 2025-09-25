import type { BuildValuesOptions, FluidPluginOptions } from './tailwind.fluid.types'

export const baseRem = 16

export function pxToRem(value: number) {
  return `${+(value / baseRem).toFixed(5)}rem`
}

export function remToPX(value: string | number): number {
  if (typeof value === 'number') return value
  const v = value.trim().toLowerCase()

  // Check if px or rem/em
  if (v.endsWith('px')) return parseFloat(v)
  if (v.endsWith('rem') || v.endsWith('em')) return parseFloat(v) * baseRem

  // plain number string
  const n = parseFloat(v)
  return Number.isFinite(n) ? n : NaN
}

export function toFluid(value: string) {
  if (!value) return ''
  const clean = `${value}`.trim()

  if (clean.includes('/')) {
    const [rawMin, rawMax] = clean.split('/').map((s) => s.trim())
    const min = Number(rawMin)
    const max = Number(rawMax)
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max)
      throw new Error(`Invalid clamp value: "${value}" (use "min/max", e.g. "38/58")`)

    const preferred = `calc(${pxToRem(min)} + (${max - min}) * ((var(--viewport) - calc(var(--min-width) * 1px)) / (var(--max-width) - var(--min-width))))`

    return `clamp(${pxToRem(min)}, ${preferred}, ${pxToRem(max)})`
  }

  const px = Number(clean)
  if (!Number.isFinite(px)) throw new Error(`Invalid number: "${value}"`)

  // Non-range: keep as length; don't try to convert to rem here
  return `calc(var(--scale) * ${px})`
}

export function getFluidOptions(options: FluidPluginOptions) {
  const screens = Object.entries(options.screens)
  return {
    tailwindScreens: Object.fromEntries(screens.map(([name, s]) => [name, `${s.viewport}px`])),
    figmaScreens: Object.fromEntries(screens.map(([name, s]) => [name, s.figma])),
  }
}

export function buildValues({
  total = 125,
  steps = 1,
  minDenominator = 1,
  withMinMax = false,
}: BuildValuesOptions = {}) {
  // base: "0" -> 0, "1" -> 1, ...
  const baseEntries = Array.from({ length: total }, (_, i) => i)
    .filter((n) => n % steps === 0)
    .map((n) => [String(n), n] as const)

  if (!withMinMax) return Object.fromEntries(baseEntries)

  // slash: "a/b" -> "a/b" with a <= b and b >= minDenominator
  const slashEntries: Array<readonly [string, string]> = []

  for (let a = 0; a < total; a += steps) {
    // denominator must be at least minDenominator AND at least 'a'
    const start = Math.max(a, minDenominator)
    for (let b = start; b < total; b += steps) {
      // b is guaranteed >= a and >= minDenominator
      slashEntries.push([`${a}/${b}`, `${a}/${b}`] as const)
    }
  }

  return Object.fromEntries([...baseEntries, ...slashEntries])
}
