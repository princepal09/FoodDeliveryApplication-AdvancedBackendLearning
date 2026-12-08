import express from 'express';
import { container } from 'tsyringe';
import { HealthController } from './health.controller.js';
const healthRouter = express.Router();

const healthController = container.resolve(HealthController);

healthRouter.get('/live', healthController.live);
healthRouter.get('/health', healthController.health);

export default healthRouter;
