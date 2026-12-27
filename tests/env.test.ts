import { describe, expect, it } from 'vitest'
import { readEnv } from '../src/config/env'

const secret = 'a'.repeat(32)

describe('readEnv', () => {
  it('refuses to start without JWT_SECRET', () => {
    expect(() => readEnv({})).toThrow('JWT_SECRET não definido')
  })

  it('refuses an empty or short JWT_SECRET', () => {
    expect(() => readEnv({ JWT_SECRET: '' })).toThrow('32 caracteres')
    expect(() => readEnv({ JWT_SECRET: 'short' })).toThrow('32 caracteres')
  })

  it('uses port 3000 by default', () => {
    expect(readEnv({ JWT_SECRET: secret })).toEqual({ PORT: 3000, JWT_SECRET: secret })
  })
})
