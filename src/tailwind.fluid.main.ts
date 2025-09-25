import plugin from 'tailwindcss/plugin'
import type { PluginAPI } from 'tailwindcss/types/config'

import { rootViewportValues } from './tailwind.fluid.root'
import type { FluidPluginOptions } from './tailwind.fluid.types'
import { buildValues, getFluidOptions, toFluid } from './tailwind.fluid.utils'

export default plugin.withOptions<FluidPluginOptions>(
  (options) => {
    return ({ matchUtilities, addBase }: PluginAPI) => {
      const { tailwindScreens, figmaScreens } = getFluidOptions(options)

      // Add Base Root Variables
      addBase(rootViewportValues({ tailwindScreens, figmaScreens }))

      // Typography
      matchUtilities(
        {
          'text-fluid': (value) => ({ fontSize: toFluid(value) }),
          'leading-fluid': (value) => ({ lineHeight: toFluid(value) }),
        },
        { values: buildValues({ withMinMax: true }), supportsNegativeValues: false },
      )

      // Widths & Heights
      matchUtilities(
        {
          'w-fluid': (value) => ({ width: toFluid(value) }),
          'h-fluid': (value) => ({ height: toFluid(value) }),
          'min-w-fluid': (value) => ({ 'min-width': toFluid(value) }),
          'max-w-fluid': (value) => ({ 'max-width': toFluid(value) }),
          'min-h-fluid': (value) => ({ 'min-height': toFluid(value) }),
          'max-h-fluid': (value) => ({ 'max-height': toFluid(value) }),
        },
        { values: buildValues(), supportsNegativeValues: false },
      )

      // Spacing
      matchUtilities(
        {
          'p-fluid': (value) => ({ padding: toFluid(value) }),
          'pt-fluid': (value) => ({ 'padding-top': toFluid(value) }),
          'pb-fluid': (value) => ({ 'padding-bottom': toFluid(value) }),
          'py-fluid': (value) => ({
            'padding-top': toFluid(value),
            'padding-bottom': toFluid(value),
          }),
          'px-fluid': (value) => ({
            'padding-left': toFluid(value),
            'padding-right': toFluid(value),
          }),
          'm-fluid': (value) => ({ margin: toFluid(value) }),
          'mt-fluid': (value) => ({ 'margin-top': toFluid(value) }),
          'mb-fluid': (value) => ({ 'margin-bottom': toFluid(value) }),
          'my-fluid': (value) => ({
            'margin-top': toFluid(value),
            'margin-bottom': toFluid(value),
          }),
          'mx-fluid': (value) => ({
            'margin-left': toFluid(value),
            'margin-right': toFluid(value),
          }),
          'mr-fluid': (value) => ({ 'margin-right': toFluid(value) }),
          'ml-fluid': (value) => ({ 'margin-left': toFluid(value) }),
          'basis-fluid': (value) => ({ flexBasis: toFluid(value) }),
          'gap-fluid': (value) => ({ gap: toFluid(value) }),
          'gap-y-fluid': (value) => ({ rowGap: toFluid(value) }),
          'gap-x-fluid': (value) => ({ columnGap: toFluid(value) }),
          'top-fluid': (value) => ({ top: toFluid(value) }),
          'bottom-fluid': (value) => ({ bottom: toFluid(value) }),
          'left-fluid': (value) => ({ left: toFluid(value) }),
          'right-fluid': (value) => ({ right: toFluid(value) }),
          'space-y-fluid': (value) => ({
            '& > :not([hidden]) ~ :not([hidden])': {
              '--tw-custom-space-y-reverse': '0',
              'margin-top': `calc(${toFluid(value)} * calc(1 - var(--tw-custom-space-y-reverse)))`,
              'margin-bottom': `calc(${toFluid(value)} * var(--tw-custom-space-y-reverse))`,
            },
          }),
          'space-x-fluid': (value) => ({
            '& > :not([hidden]) ~ :not([hidden])': {
              '--tw-custom-space-x-reverse': '0',
              'margin-left': `calc(${toFluid(value)} * calc(1 - var(--tw-custom-space-x-reverse)))`,
              'margin-right': `calc(${toFluid(value)} * var(--tw-custom-space-x-reverse))`,
            },
          }),
          'translate-y-fluid': (value) => ({ '--tw-translate-y': toFluid(value) }),
          'translate-x-fluid': (value) => ({ '--tw-translate-x': toFluid(value) }),
        },
        { values: buildValues(), supportsNegativeValues: true },
      )
    }
  },
  (options) => {
    const { tailwindScreens } = getFluidOptions(options)
    return { theme: { extend: { screens: tailwindScreens } } }
  },
)
