import { inject, injectable } from 'tsyringe';
import { InfrastructureTokens } from '../container/index.js';
import type { ILogger } from '../../shared/logger/logger.interface.js';

@injectable()
export class CacheMetrics {
  constructor(@inject(InfrastructureTokens.Logger) private readonly logger: ILogger) {}

  recordHit(key: string): void {
    this.logger.debug('Cache Hit', { key });
  }
  recordMiss(key: string): void {
    this.logger.debug('Cache Miss', { key });
  }
  recordSet(key: string): void {
    this.logger.debug('Cache Set', { key });
  }
  recordDelete(key: string): void {
    this.logger.debug('Cache Delete', { key });
  }
  recordExists(key: string): void {
    this.logger.debug('Cache Exists', { key });
  }
  recordIncrement(key: string): void {
    this.logger.debug('Cache Incremented', { key });
  }
  recordExpire(key: string, ttlInSeconds: number): void {
    this.logger.debug('Cache Expiry set', { key, ttlInSeconds });
  }
  recordFailure(operation: string, key: string, error: unknown): void {
    this.logger.warn('Cache Operation Failed', {
      operation,
      key,
      error,
    });
  }
  recordLatency(operation: string, key: string, durationMs: number): void {
    this.logger.debug('Cache Latency', {
      operation,
      key,
      durationMs,
    });
  }
}
