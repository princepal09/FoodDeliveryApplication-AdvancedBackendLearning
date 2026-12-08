import { catchAsync } from '../../shared/utils/CatchAsync.js';
import { Request, Response } from 'express';
import { injectable, inject } from 'tsyringe';
import { InfrastructureTokens } from '../../infrastructure/container/index.js';
import { HealthService } from '../../infrastructure/observability/health.service.js';

@injectable()
export class HealthController {
  constructor(
    @inject(InfrastructureTokens.DatabaseService) private readonly healthyService: HealthService,
  ) {}

  live = catchAsync(async (req: Request, res: Response) => {
    return res.status(200).json({
      success: true,
      status: 'alive',
      timestamp: new Date().toISOString(),
    });
  });

  health = catchAsync(async (req: Request, res: Response) => {
    const services = await this.healthyService.getHealthStatus();
    return res.status(200).json({
      success: true,
      status: 'ready',
      services,
      timestamp: new Date().toISOString(),
    });
  });
}
