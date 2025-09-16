const logService = require('../services/logService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async getLogs(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const logs = await logService.listLogs(repoId, actor);
      return { logs };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      throw err;
    }
  },

  async insertLog(req, reply) {
    const { repo_id, user_id, action, metadata } = req.body;
    if (!repo_id || !action) return reply.code(400).send(badRequest('Missing repo_id or action'));

    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const log = await logService.insertLog({ repo_id, user_id, action, metadata }, actor);
      return { log };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      throw err;
    }
  },
};
