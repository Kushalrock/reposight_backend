
const jwtAuth = require('../middleware/jwtAuth');
const reviewController = require('../controllers/reviewController');
const reviewSchemas = require('../schemas/review');
const repoSchemas = require('../schemas/repo');

async function reviewRoutes(fastify) {
  // Logged-in user leaves a review

  fastify.post('/repos/:repoId/reviews', {
    preHandler: [jwtAuth],
    schema: {
      description: 'Leave a review for a repository',
      params: repoSchemas.repoIdParam,
      body: reviewSchemas.reviewRequest,
      response: {
        200: reviewSchemas.reviewResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, reviewController.leaveReview);

  // Public: list reviews for a repo

  fastify.get('/repos/:repoId/reviews', {
    schema: {
      description: 'List reviews for a repository',
      params: repoSchemas.repoIdParam,
      response: {
        200: {
          type: 'object',
          properties: {
            data: { type: 'array', items: reviewSchemas.review },
          },
        },
      },
    },
  }, reviewController.getReviewsByRepo);
}

module.exports = reviewRoutes;
