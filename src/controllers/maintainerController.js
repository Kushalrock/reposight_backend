const maintainerService = require('../services/maintainerService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async addMaintainer(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const { user_id, role } = req.body;
    if (!user_id) return reply.code(400).send(badRequest('Missing user_id'));

    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const maintainer = await maintainerService.addMaintainer(repoId, actor, user_id, role);
      return { maintainer };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      throw err;
    }
  },

  async removeMaintainer(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const { user_id } = req.body;
    if (!user_id) return reply.code(400).send(badRequest('Missing user_id'));

    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const result = await maintainerService.removeMaintainer(repoId, actor, user_id);
      return result;
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      throw err;
    }
  },

  async listMaintainers(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const maintainers = await maintainerService.listMaintainers(repoId);
    return { maintainers };
  },
};
