
const hybridAuth = require('../middleware/hybridAuth');
const prController = require('../controllers/prController');
const prSchemas = require('../schemas/pr');
const userSchemas = require('../schemas/user');

async function prRoutes(fastify) {
  // Public: view PRs of a contributor

  fastify.get('/users/:userId/prs', {
    schema: {
      description: 'List PRs by contributor',
      params: userSchemas.userIdParam,
      response: {
        200: {
          type: 'object',
          properties: {
            data: { type: 'array', items: prSchemas.pullRequest },
          },
        },
        400: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, prController.getContributorPRs);

  // Bot inserts PRs

  fastify.post('/prs', {
    preHandler: [hybridAuth],
    schema: {
      description: 'Insert a new PR',
      body: prSchemas.prRequest,
      response: {
        200: prSchemas.prResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, prController.insertPR);

  // Merge PR

  fastify.post('/prs/:prId/merge', {
    preHandler: [hybridAuth],
    schema: {
      description: 'Merge a PR',
      params: prSchemas.prIdParam,
      response: {
        200: prSchemas.prResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
        403: { type: 'object', properties: { error: { type: 'string' } } },
        404: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, prController.mergePR);
}

module.exports = prRoutes;
