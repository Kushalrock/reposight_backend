const hybridAuth = require('../middleware/hybridAuth');
const logController = require('../controllers/logController');

async function logRoutes(fastify) {
  // Maintainer or bot: view logs
  fastify.get('/repos/:repoId/logs', { preHandler: [hybridAuth] }, logController.getLogs);

  // Bot (or admin) can insert explicit logs
  fastify.post('/logs', { preHandler: [hybridAuth] }, logController.insertLog);
}

module.exports = logRoutes;
