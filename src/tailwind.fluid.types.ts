export type BuildValuesOptions = {
  total?: number // how many integers to generate (0..total-1)
  steps?: number // step size for both parts
  minDenominator?: number // lowest allowed denominator (default 1 so no x/0)
  withMinMax?: boolean
}

export interface FluidPluginOptions {
  screens: Record<string, { figma: number; viewport: number }>
}

export type ModifierMap = Record<string, string>
