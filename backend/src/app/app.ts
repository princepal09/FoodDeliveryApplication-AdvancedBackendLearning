import "reflect-metadata"

import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import healthRouter from './health/health.route.js';
import { requestLogger } from './middleware/request-logger.middleware.js';
import { corsOptions } from './config/cors.js';
export const app = express();

app.use(helmet());
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors(corsOptions));

app.use(healthRouter);
