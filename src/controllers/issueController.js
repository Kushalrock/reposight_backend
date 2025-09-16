const issueService = require('../services/issueService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async getIssuesByRepo(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const issues = await issueService.getIssuesByRepo(repoId);
    return { issues };
  },

  async getIssuesByDifficulty(req, reply) {
    const level = parseInt(req.query.difficulty, 10);
    if (isNaN(level) || level < 1 || level > 5) {
      return reply.code(400).send(badRequest('Difficulty must be 1–5'));
    }

    const issues = await issueService.getIssuesByDifficulty(level);
    return { issues };
  },

  async closeIssue(req, reply) {
    const issueId = parseInt(req.params.id, 10);
    if (isNaN(issueId)) return reply.code(400).send(badRequest('Invalid issue ID'));

    // Build actor from auth
    const actor =
      req.authType === 'bot'
        ? { type: 'bot' }
        : { type: 'user', userId: req.user.id };

    try {
      const closed = await issueService.closeIssue(issueId, actor);
      return { issue: closed };
    } catch (err) {
      if (err.message === 'Forbidden') return reply.code(403).send({ error: 'Forbidden' });
      if (err.message === 'NotFound') return reply.code(404).send({ error: 'Issue not found' });
      throw err;
    }
  },
};
