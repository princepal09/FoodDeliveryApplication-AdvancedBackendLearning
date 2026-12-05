import { logger } from '../shared/logger/logger.js';

export const bootstrap = async (): Promise<void> => {
  logger.info('Bootstrapping application...');
};
