import { inject, injectable } from 'tsyringe';
import { registerQueryLogger } from './query-logger.js';
import { PrismaClient } from '../../../generated/prisma/client.js';
import { InfrastructureTokens } from '../container/index.js';
import type { Logger } from 'pino';

@injectable()
export class DatabaseService {
  constructor(
    @inject(InfrastructureTokens.PrismaClient) private readonly prisma: PrismaClient,
    @inject(InfrastructureTokens.Logger) private readonly logger: Logger,
  ) {}
  public connectDatabase = async (): Promise<void> => {
    try {
      this.logger.info('Connecting to Database...');

      registerQueryLogger();

      await this.prisma.$connect();

      this.logger.info('Database connected successfully');
    } catch (error) {
      this.logger.fatal({ error }, 'Failed to connect to Database.');

      throw error;
    }
  };

  public disconnectDatabase = async (): Promise<void> => {
    try {
      this.logger.info('Disconnecting from Database...');

      await this.prisma.$disconnect();

      this.logger.info('Database disconnected successfully.');
    } catch (error) {
      this.logger.error({ error }, 'Failed to disconnect from Database.');

      throw error;
    }
  };

  public checkDatabaseHealth = async () => {
    try {
      const start = process.hrtime.bigint();

      await this.prisma.$queryRaw`SELECT 1`;

      const latency = Number(process.hrtime.bigint() - start) / 1_000_000;
      return {
        status: 'healthy',
        latency,
      };
    } catch (error) {
      return {
        status: 'unhealthy',
      };
    }
  };
}
