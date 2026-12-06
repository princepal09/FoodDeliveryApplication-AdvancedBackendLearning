import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number(),
  FROTEND_URL: z.string(),
  DATABASE_URL: z.string()
});

export type Env = z.infer<typeof envSchema>;
