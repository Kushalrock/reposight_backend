const starsForksController = require('../controllers/starsForksController');

async function starsForksRoutes(fastify) {
  // Public: view repo growth history (weekly snapshots, up to 1 year)
  fastify.get('/repos/:repoId/history', starsForksController.getRepoHistory);
}

module.exports = starsForksRoutes;
