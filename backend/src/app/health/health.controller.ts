import { getHealthStatus } from '../../infrastructure/observability/health.service.js';
import { catchAsync } from '../../shared/utils/CatchAsync.js';
import { Request, Response } from 'express';

export class HealthController {
  constructor() {}

  live = catchAsync(async (req: Request, res: Response) => {
    return res.status(200).json({
      success: true,
      status: 'alive',
      timestamp: new Date().toISOString(),
    });
  });

  health = catchAsync(async (req: Request, res: Response) => {
    const services = await getHealthStatus();
    return res.status(200).json({
      success: true,
      status: 'ready',
      services,
      timestamp: new Date().toISOString(),
    });
  });
}
