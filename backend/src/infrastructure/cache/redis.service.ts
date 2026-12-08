import { InfrastructureTokens } from '../container/index.js';
import { injectable, inject } from 'tsyringe';
import type { Redis } from 'ioredis';
import type { Logger } from 'pino';

@injectable()
export class RedisService {
  constructor(
    @inject(InfrastructureTokens.RedisClient) private readonly redis: Redis,
    @inject(InfrastructureTokens.Logger) private readonly logger: Logger,
  ) {}
  connectRedis = async () => {
    try {
      this.logger.info('Connecting to redis...');

      await this.redis.connect();

      this.logger.info('Connected to redis successfully');
    } catch (error) {
      this.logger.fatal({ error }, 'Failed to connect to Redis');
      throw error;
    }
  };

  disconnectRedis = async (): Promise<void> => {
    try {
      this.logger.info('Disconnecting from redis...');
      await this.redis.quit();
      this.logger.info('Redis disconnected successfully.');
    } catch (error) {
      this.logger.fatal({ error }, 'Failed to disconnect redis gracefully');
      throw error;
    }
  };

  checkRedisHealth = async () => {
    try {
      const start = process.hrtime.bigint();

      await this.redis.ping();

      const latency = Number(process.hrtime.bigint() - start) / 1_000_000;

      return {
        status: 'healthy',
        latency,
      };
    } catch (error) {
      this.logger.fatal({ error }, 'Failed to disconnect redis gracefully');
      throw error;
    }
  };
}
