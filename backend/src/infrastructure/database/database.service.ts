import { logger } from '../../shared/logger/logger.js';
import { prisma } from './prisma.js';

export const connectDatabase = async (): Promise<void> => {
  try {
    logger.info('Connecting to PostgreSQL...');

    await prisma.$connect();

    logger.info('PostgreSQL connected successfully.');
  } catch (error) {
    logger.fatal({ error }, 'Failed to connect to PostgreSQL.');

    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    logger.info('Disconnecting from PostgreSQL...');

    await prisma.$disconnect();

    logger.info('PostgreSQL disconnected successfully.');
  } catch (error) {
    logger.error({ error }, 'Failed to disconnect from PostgreSQL.');

    throw error;
  }
};
