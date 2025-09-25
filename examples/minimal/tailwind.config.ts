import type { Config } from 'tailwindcss'
import { tailwindFluid } from '../../src'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [
    tailwindFluid({
      screens: {
        mobile:  { figma: 375,  viewport: 375 },
        tablet:  { figma: 768,  viewport: 768 },
        desktop: { figma: 1560, viewport: 1024 },
        max:     { figma: 1560, viewport: 1560 },
      }
    })
  ],
} satisfies Config
