const tagService = require('../services/tagService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async addTag(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const { tag } = req.body;
    if (!tag) return reply.code(400).send(badRequest('Missing tag'));

    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const added = await tagService.addTag(repoId, actor, tag);
      return { tag: added };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      throw err;
    }
  },

  async removeTag(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const { tag } = req.body;
    if (!tag) return reply.code(400).send(badRequest('Missing tag'));

    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const removed = await tagService.removeTag(repoId, actor, tag);
      return { tag: removed };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      throw err;
    }
  },

  async listTags(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const tags = await tagService.listTags(repoId);
    return { tags };
  },
};
