import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number(),
  FROTEND_URL: z.string(),
  DATABASE_URL: z.string(),
  REDIS_PORT: z.coerce.number(),
  REDIS_HOST: z.string(),
  CACHE_PREFIX: z.string(),
  CACHE_VERSION: z.string(),
  APP_NAME: z.string(),
});

export type Env = z.infer<typeof envSchema>;
