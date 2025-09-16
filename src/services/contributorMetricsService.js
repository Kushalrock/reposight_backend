const repos = require('../repositories');
const logger = require('../utils/logger');

async function getContributorMetrics(userId) {
  return await repos.contributorMetricsRepo.getMetricsByUser(userId);
}

async function incrementPRCount(userId, repoId, actor = { type: 'bot' }) {
  const metrics = await repos.contributorMetricsRepo.incrementPRCount(userId, repoId);
  try {
    await repos.logRepo.insertLog({
      repo_id: repoId,
      user_id: userId,
      action: 'contributor_metrics_updated',
      metadata: { type: 'incrementPRCount', metrics },
    });
  } catch (err) {
    logger.warn({ err }, 'Failed to log contributor metrics update');
  }
  return metrics;
}

async function incrementMergedPR(userId, repoId, actor = { type: 'bot' }) {
  const metrics = await repos.contributorMetricsRepo.incrementMergedPR(userId);
  try {
    await repos.logRepo.insertLog({
      repo_id: repoId,
      user_id: userId,
      action: 'contributor_metrics_updated',
      metadata: { type: 'incrementMergedPR', metrics },
    });
  } catch (err) {
    logger.warn({ err }, 'Failed to log contributor metrics update');
  }
  return metrics;
}

async function updateFeedbackScore(userId, repoId, newRating, actor = { type: 'user', userId }) {
  const metrics = await repos.contributorMetricsRepo.updateFeedbackScore(userId, newRating);
  try {
    await repos.logRepo.insertLog({
      repo_id: repoId,
      user_id: userId,
      action: 'contributor_metrics_updated',
      metadata: { type: 'updateFeedbackScore', metrics },
    });
  } catch (err) {
    logger.warn({ err }, 'Failed to log contributor metrics update');
  }
  return metrics;
}

module.exports = {
  getContributorMetrics,
  incrementPRCount,
  incrementMergedPR,
  updateFeedbackScore,
};
