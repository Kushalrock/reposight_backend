const starsForksService = require('../services/starsForksService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async getRepoHistory(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const history = await starsForksService.getHistory(repoId);
    return { history };
  },
};
