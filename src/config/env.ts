import dotenv from 'dotenv'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  JWT_SECRET: z
    .string({ error: 'JWT_SECRET não definido' })
    .min(32, 'JWT_SECRET precisa ter ao menos 32 caracteres'),
})

export function readEnv(source: NodeJS.ProcessEnv) {
  const parsed = envSchema.safeParse(source)
  if (!parsed.success) {
    const problems = parsed.error.issues.map(issue => issue.message).join('; ')
    throw new Error(`Configuração inválida: ${problems}. Veja o arquivo .env.example.`)
  }
  return parsed.data
}

dotenv.config({ quiet: true })

export const env = readEnv(process.env)
