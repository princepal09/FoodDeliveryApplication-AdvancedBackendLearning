import type { CorsOptions } from 'cors';
import cors from 'cors';
import { env } from '../../app/config/env.config.js';

export const corsOptions: CorsOptions = {
  origin: env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
};

export const corsMiddleware = cors(corsOptions);
