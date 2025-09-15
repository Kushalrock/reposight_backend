const jwtAuth = require('../middleware/jwtAuth');
const repoController = require('../controllers/repoController');

async function repoRoutes(fastify) {
  fastify.get('/repos/search', repoController.searchRepos);
  fastify.get('/repos/:id', repoController.getRepoDetails);

  // protected (maintainers only)
  fastify.patch('/repos/:id', { preHandler: [jwtAuth] }, repoController.updateRepo);
}

module.exports = repoRoutes;
