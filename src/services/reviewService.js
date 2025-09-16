const repos = require('../repositories');
const logger = require('../utils/logger');

async function leaveReview(repoId, userId, { rating, comment }) {
  // Upsert (one review per user per repo)
  const review = await repos.reviewRepo.insertReview({
    repo_id: repoId,
    user_id: userId,
    rating,
    comment,
  });

  // Update repo metrics
  try {
    await repos.metricsRepo.updateRepoMetrics(repoId, {
      last_calculated_at: new Date().toISOString(),
    });
  } catch (err) {
    logger.warn({ err }, 'Failed to update repo metrics after review');
  }

  await repos.logRepo.insertLog({
    repo_id: repoId,
    user_id: userId,
    action: 'review_given',
    metadata: { rating, comment },
  });

  return review;
}

async function getReviewsByRepo(repoId) {
  return await repos.reviewRepo.getReviewsForRepo(repoId);
}

module.exports = { leaveReview, getReviewsByRepo };
