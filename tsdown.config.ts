import { defineConfig } from 'tsdown'

// ES modules for bundlers and modern Node; CommonJS for require() and Jest's default setup.
export default defineConfig({
  entry: ['src/index.ts', 'src/countries.ts', 'src/time-zones.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: false,
  clean: true,
  target: 'es2022',
  platform: 'neutral',
})
