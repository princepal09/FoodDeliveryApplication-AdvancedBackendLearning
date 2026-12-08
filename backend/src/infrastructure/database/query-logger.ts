import { ILogger } from '../../shared/logger/logger.interface.js';
import { InfrastructureTokens } from '../container/index.js';
import { prisma } from './prisma.js';
import { container } from 'tsyringe';
export const registerQueryLogger = () => {
  const logger = container.resolve<ILogger>(InfrastructureTokens.Logger);
  prisma.$on('query', (event) => {
    logger.debug('Database query executed', {
      component: 'database',
      query: event.query,
      duration: event.duration,
      target: event.target,
    });
  });
};
