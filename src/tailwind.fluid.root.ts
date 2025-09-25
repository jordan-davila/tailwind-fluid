export type RootViewportValuesProps = {
  tailwindScreens: Record<string, string | number>
  figmaScreens: Record<string, number>
}

export function rootViewportValues({ tailwindScreens, figmaScreens }: RootViewportValuesProps) {
  // Parse screen values to px numbers
  const parsed: { name: string; px: number }[] = []
  Object.entries(tailwindScreens).forEach(([name, val]) => {
    const px = typeof val === 'number' ? val : parseInt(String(val), 10)
    if (Number.isFinite(px)) parsed.push({ name, px })
  })

  // Sort ascending
  parsed.sort((a, b) => a.px - b.px)

  const minScreen = parsed[0]
  const maxScreen = parsed[parsed.length - 1]

  // Emit :root vars per range using @media
  const css: Record<string, any> = {}

  parsed.forEach(({ name, px }) => {
    // Pick the Figma reference width for this range
    const figmaScreen = figmaScreens[name] ?? px

    const rule = {
      '--figma-screen-name': String(name),
      '--figma-screen-width': String(figmaScreen),
      '--min-width': String(minScreen.px),
      '--max-width': String(maxScreen.px),
      '--viewport': `clamp(calc(var(--min-width) * 1px), 100vw, calc(var(--max-width) * 1px))`,
      '--scale': `calc(var(--viewport) / var(--figma-screen-width))`,
    }

    if (px === minScreen.px) css[':root'] = rule
    else if (px === maxScreen.px) css[`@media (min-width: ${px}px)`] = { ':root': rule }
    else css[`@media (min-width: ${px}px)`] = { ':root': rule }
  })

  return css
}
