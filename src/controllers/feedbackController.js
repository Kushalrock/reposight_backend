const feedbackService = require('../services/feedbackService');
const { badRequest, forbidden } = require('../utils/errors');

module.exports = {
  async leaveFeedback(req, reply) {
    const { pr_id, issue_classification_rating, repo_experience_rating, documentation_rating, onboarding_rating, comment } = req.body;

    if (!pr_id) return reply.code(400).send(badRequest('Missing pr_id'));

    try {
      const feedback = await feedbackService.leaveFeedback(pr_id, req.user.id, {
        issue_classification_rating,
        repo_experience_rating,
        documentation_rating,
        onboarding_rating,
        comment,
      });
      return { feedback };
    } catch (err) {
      if (err.message === 'NotFound') return reply.code(404).send({ error: 'PR not found for this contributor' });
      throw err;
    }
  },

  async getFeedbackByRepo(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const feedback = await feedbackService.getFeedbackByRepo(repoId);
    return { feedback };
  },
};
