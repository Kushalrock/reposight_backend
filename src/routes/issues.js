
const hybridAuth = require('../middleware/hybridAuth');
const issueController = require('../controllers/issueController');
const issueSchemas = require('../schemas/issue');
const repoSchemas = require('../schemas/repo');

async function issueRoutes(fastify) {

  fastify.get('/repos/:repoId/issues', {
    schema: {
      description: 'List issues for a repository',
      params: repoSchemas.repoIdParam,
      response: {
        200: {
          type: 'object',
          properties: {
            data: { type: 'array', items: issueSchemas.issue },
          },
        },
      },
    },
  }, issueController.getIssuesByRepo);

  fastify.get('/issues', {
    schema: {
      description: 'List issues by difficulty',
      querystring: {
        type: 'object',
        properties: {
          difficulty: { type: 'integer', minimum: 1, maximum: 5 },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            data: { type: 'array', items: issueSchemas.issue },
          },
        },
      },
    },
  }, issueController.getIssuesByDifficulty);

  fastify.patch('/issues/:id/close', {
    preHandler: [hybridAuth],
    schema: {
      description: 'Close an issue',
      params: issueSchemas.issueIdParam,
      response: {
        200: issueSchemas.issueResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
        403: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, issueController.closeIssue);
}

module.exports = issueRoutes;

