
const contributorMetricsController = require('../controllers/contributorMetricsController');
const userSchemas = require('../schemas/user');
const contributorMetricsSchemas = require('../schemas/contributorMetrics');

async function contributorMetricsRoutes(fastify) {

  fastify.get('/users/:userId/metrics', {
    schema: {
      description: 'Get contributor metrics for a user',
      params: userSchemas.userIdParam,
      response: {
        200: contributorMetricsSchemas.contributorMetricsResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, contributorMetricsController.getContributorMetrics);
}

module.exports = contributorMetricsRoutes;
