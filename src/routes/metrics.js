const metricsController = require('../controllers/metricsController');

async function metricsRoutes(fastify) {
  fastify.get('/repos/:repoId/metrics', metricsController.getRepoMetrics);
  fastify.get('/trending', metricsController.getTrending);
}

module.exports = metricsRoutes;
