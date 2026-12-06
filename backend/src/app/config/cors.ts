import { env } from './env.config.js';

export const corsOptions = {
  origin: env.FROTEND_URL,
  credentials: true,
};
