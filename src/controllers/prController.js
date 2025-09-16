const prService = require('../services/prService');
const { badRequest, forbidden } = require('../utils/errors');

module.exports = {
  async getContributorPRs(req, reply) {
    const userId = parseInt(req.params.userId, 10);
    if (isNaN(userId)) return reply.code(400).send(badRequest('Invalid user ID'));

    const prs = await prService.getPRsByContributor(userId);
    return { prs };
  },

  async insertPR(req, reply) {
    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user?.id };

    try {
      const pr = await prService.insertPR(req.body, actor);
      return { pr };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send(forbidden('Not allowed'));
      throw err;
    }
  },

  async mergePR(req, reply) {
    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user?.id };

    const prId = parseInt(req.params.prId, 10);
    if (isNaN(prId)) return reply.code(400).send(badRequest('Invalid PR ID'));

    try {
      const pr = await prService.mergePR(prId, actor);
      return { pr };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send(forbidden('Not allowed'));
      if (err.message === 'NotFound') return reply.code(404).send({ error: 'PR not found' });
      throw err;
    }
  },
};
