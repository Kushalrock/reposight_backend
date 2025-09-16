const metricsReadService = require('../services/metricsReadService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async getRepoMetrics(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const metrics = await metricsReadService.getRepoMetrics(repoId);
    return { metrics };
  },


  async getTrending(req, reply) {
    const { limit } = req.query;
    const repos = await metricsReadService.getTrendingRepos(limit ? parseInt(limit, 10) : 10);
    return { trending: repos };
  },
};
