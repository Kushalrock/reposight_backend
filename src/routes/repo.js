
const hybridAuth = require('../middleware/hybridAuth');
const repoController = require('../controllers/repoController');
const repoSchemas = require('../schemas/repo');

async function repoRoutes(fastify) {

  fastify.get('/repos/search', {
    schema: {
      description: 'Search repositories',
      querystring: {
        type: 'object',
        properties: {
          tags: { type: 'array', items: { type: 'string' } },
          language: { type: 'string' },
          minStars: { type: 'integer' },
          minForks: { type: 'integer' },
          difficulty: { type: 'integer', minimum: 1, maximum: 5 },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            data: { type: 'array', items: repoSchemas.repository },
          },
        },
      },
    },
  }, repoController.searchRepos);

  fastify.get('/repos/:id', {
    schema: {
      description: 'Get repository details',
      params: repoSchemas.repoIdParam,
      response: {
        200: repoSchemas.repoResponse,
        404: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, repoController.getRepoDetails);

  fastify.patch('/repos/:id', {
    preHandler: [hybridAuth],
    schema: {
      description: 'Update repository',
      params: repoSchemas.repoIdParam,
      body: {
        type: 'object',
        properties: {
          description: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      response: {
        200: repoSchemas.repoResponse,
        400: { type: 'object', properties: { error: { type: 'string' } } },
        403: { type: 'object', properties: { error: { type: 'string' } } },
      },
    },
  }, repoController.updateRepo);
}

module.exports = repoRoutes;