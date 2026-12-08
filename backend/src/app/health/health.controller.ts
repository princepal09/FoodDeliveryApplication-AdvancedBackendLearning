import { catchAsync } from '../../shared/utils/CatchAsync.js';
import { Request, Response } from 'express';
import { injectable, inject } from 'tsyringe';
import { InfrastructureTokens } from '../../infrastructure/container/index.js';
import { HealthService } from '../../infrastructure/observability/health.service.js';
import type { ILogger } from '../../shared/logger/logger.interface.js';
import { LoggerFactory } from '../../infrastructure/observability/logger/logger-factory.js';

@injectable()
export class HealthController {
  constructor(
    @inject(InfrastructureTokens.HealthService) private readonly healthyService: HealthService,
    @inject(InfrastructureTokens.Logger) private readonly logger: ILogger,

    loggerFactory: LoggerFactory,
  ) {
    this.logger = loggerFactory.create({
      component: 'HealthService',
      module: 'App',
    });
  }

  live = catchAsync(async (req: Request, res: Response) => {
    return res.status(200).json({
      success: true,
      status: 'alive',
      timestamp: new Date().toISOString(),
    });
  });

  health = catchAsync(async (req: Request, res: Response) => {
    const services = await this.healthyService.getHealthStatus();

    this.logger.info('Health Service');
    return res.status(200).json({
      success: true,
      status: 'ready',
      services,
      timestamp: new Date().toISOString(),
    });
  });
}
