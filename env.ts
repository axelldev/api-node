import { env as loadEnv } from 'custom-env'
import { z } from 'zod'

process.env.APP_STAGE = process.env.APP_STAGE || 'dev'

const isProduction = process.env.APP_STAGE === 'prod'
const isDevelopment = process.env.APP_STAGE === 'dev'
const isTest = process.env.APP_STAGE === 'test'

if (isDevelopment) {
  loadEnv()
} else if (isTest) {
  loadEnv('test')
}

const envSchema = z.object({
  NODE_ENV: z.enum(['prod', 'dev', 'test']).default('dev'),
  APP_STAGE: z.enum(['prod', 'dev', 'test']).default('dev'),
  PORT: z.coerce.number().positive().default(3000),
  DATABASE: z.string().startsWith('postgresql://'),
  JWT_SECRET: z.string().min(32, 'must be 32 characters long'),
})
