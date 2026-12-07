import { logger } from '../../shared/logger/logger.js';
import { prisma } from './prisma.js';

export class DatabaseService {
  connectDatabase = async (): Promise<void> => {
    try {
      logger.info('Connecting to Database...');

      await prisma.$connect();

      logger.info('Database connected successfully');
    } catch (error) {
      logger.fatal({ error }, 'Failed to connect to Database.');

      throw error;
    }
  };

  disconnectDatabase = async (): Promise<void> => {
    try {
      logger.info('Disconnecting from Database...');

      await prisma.$disconnect();

      logger.info('Database disconnected successfully.');
    } catch (error) {
      logger.error({ error }, 'Failed to disconnect from Database.');

      throw error;
    }
  };
}
