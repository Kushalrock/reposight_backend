const contributorMetricsService = require('../services/contributorMetricsService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async getContributorMetrics(req, reply) {
    const userId = parseInt(req.params.userId, 10);
    if (isNaN(userId)) return reply.code(400).send(badRequest('Invalid user ID'));

    const metrics = await contributorMetricsService.getContributorMetrics(userId);
    return { metrics };
  },
};
