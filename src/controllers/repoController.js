const repoService = require('../services/repoService');
const { badRequest, forbidden } = require('../utils/errors');

module.exports = {
  async searchRepos(req, reply) {
    const { tags, language, minStars, minForks, difficulty } = req.query;
    const repos = await repoService.searchRepos({ tags, language, minStars, minForks, difficulty });
    return { repos };
  },

  async getRepoDetails(req, reply) {
    const repoId = parseInt(req.params.id, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const repo = await repoService.getRepoDetails(repoId);
    if (!repo) return reply.code(404).send({ error: 'Repo not found' });

    return { repo };
  },

  async updateRepo(req, reply) {
    const repoId = parseInt(req.params.id, 10);
    const userId = req.user.userId;

    try {
      const updated = await repoService.updateRepo(repoId, userId, req.body);
      return { repo: updated };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send(forbidden('Not a maintainer'));
      throw err;
    }
  },
};
