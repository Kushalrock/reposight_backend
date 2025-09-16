const reviewService = require('../services/reviewService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async leaveReview(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const { rating, comment } = req.body;
    if (!rating || rating < 1 || rating > 5) {
      return reply.code(400).send(badRequest('Rating must be between 1 and 5'));
    }

    const review = await reviewService.leaveReview(repoId, req.user.id, { rating, comment });
    return { review };
  },

  async getReviewsByRepo(req, reply) {
    const repoId = parseInt(req.params.repoId, 10);
    if (isNaN(repoId)) return reply.code(400).send(badRequest('Invalid repo ID'));

    const reviews = await reviewService.getReviewsByRepo(repoId);
    return { reviews };
  },
};
