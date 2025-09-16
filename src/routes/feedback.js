
const jwtAuth = require('../middleware/jwtAuth');
const feedbackController = require('../controllers/feedbackController');
const feedbackSchemas = require('../schemas/feedback');
const repoSchemas = require('../schemas/repo');

async function feedbackRoutes(fastify) {
  // Contributors leave feedback (requires JWT)

  fastify.post('/feedback', {
    preHandler: [jwtAuth],
    schema: {
      description: 'Leave feedback for a PR',
      body: feedbackSchemas.feedbackRequest,
      response: {
        200: feedbackSchemas.feedbackResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, feedbackController.leaveFeedback);

  // Public: see repo feedback

  fastify.get('/repos/:repoId/feedback', {
    schema: {
      description: 'List feedback for a repository',
      params: repoSchemas.repoIdParam,
      response: {
        200: {
          type: 'object',
          properties: {
            data: { type: 'array', items: feedbackSchemas.feedback },
          },
        },
      },
    },
  }, feedbackController.getFeedbackByRepo);
}

module.exports = feedbackRoutes;
