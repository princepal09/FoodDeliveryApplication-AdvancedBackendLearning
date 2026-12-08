import { container } from 'tsyringe';
import { app } from './app.js';
import { env } from './config/env.config.js';
import { InfrastructureTokens } from '../infrastructure/container/index.js';
import { ILogger } from '../shared/logger/logger.interface.js';

const port = env.PORT;

const logger = container.resolve<ILogger>(InfrastructureTokens.Logger);
export const createServer = () => {
  const server = app.listen(port, () => {
    logger.info(`Server running on PORT: ${port}`);
  });

  return server;
};
