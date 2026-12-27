import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    env: { JWT_SECRET: 'test-secret-that-is-only-used-by-the-test-suite' },
  },
})
