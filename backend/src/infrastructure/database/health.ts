import { checkApiHealth } from '../../app/health/health.service.js';

export const getHealthStatus = async () => {
  return {
    api: await checkApiHealth(),
  };
};
