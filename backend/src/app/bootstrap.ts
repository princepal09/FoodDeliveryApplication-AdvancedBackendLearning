import { connectDatabase } from '../infrastructure/database/database.service.js';
import { registerQueryLogger } from '../infrastructure/database/query-logger.js';
import { logger } from '../shared/logger/logger.js';

export const bootstrap = async (): Promise<void> => {
  logger.info('Bootstrapping application...');

  registerQueryLogger();
  await connectDatabase();
};
