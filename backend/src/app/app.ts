import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import healthRouter from './health/health.route.js';
import { corsOptions } from './config/cors.js';
import { container } from 'tsyringe';
import { HttpLogger } from '../infrastructure/observability/logger/http.logger.js';
import { RequestContextMiddleware } from '../infrastructure/observability/request-context/request-context.middleware.js';
import { ErrorHandlerMiddleware } from './middleware/error-handle.middleware.js';

export const app = express();

const requestContextMiddleware = container.resolve(RequestContextMiddleware);
app.use(requestContextMiddleware.handle);

app.use(helmet());

const httpLogger = container.resolve(HttpLogger);
app.use(httpLogger.middleware);

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(healthRouter);

const errorHandler = container.resolve(ErrorHandlerMiddleware);
app.use(errorHandler.handle);
