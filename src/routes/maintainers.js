const hybridAuth = require('../middleware/hybridAuth');
const maintainerController = require('../controllers/maintainerController');

async function maintainerRoutes(fastify) {
  // List maintainers (public)
  fastify.get('/repos/:repoId/maintainers', maintainerController.listMaintainers);

  // Add/remove maintainers (maintainer or bot)
  fastify.post('/repos/:repoId/maintainers', { preHandler: [hybridAuth] }, maintainerController.addMaintainer);
  fastify.delete('/repos/:repoId/maintainers', { preHandler: [hybridAuth] }, maintainerController.removeMaintainer);
}

module.exports = maintainerRoutes;
