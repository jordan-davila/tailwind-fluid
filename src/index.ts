// Entry point for the package.
// Exposes the Tailwind plugin as both default and named export `tailwindFluid`,
// and re-exports the TypeScript types.
import tailwindFluid from './tailwind.fluid.main'
export default tailwindFluid
export { default as tailwindFluid } from './tailwind.fluid.main'
export * from './tailwind.fluid.types'
