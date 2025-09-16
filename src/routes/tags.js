const hybridAuth = require('../middleware/hybridAuth');
const tagController = require('../controllers/tagController');

async function tagRoutes(fastify) {
  // Public: view tags
  fastify.get('/repos/:repoId/tags', tagController.listTags);

  // Maintainers OR bot: manage tags
  fastify.post('/repos/:repoId/tags', { preHandler: [hybridAuth] }, tagController.addTag);
  fastify.delete('/repos/:repoId/tags', { preHandler: [hybridAuth] }, tagController.removeTag);
}

module.exports = tagRoutes;
