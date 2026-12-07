import { defineConfig } from 'vitest/config'

// test/consumer holds a project of its own, run by `pnpm test:consumers`.
export default defineConfig({ test: { include: ['test/*.test.ts'] } })
