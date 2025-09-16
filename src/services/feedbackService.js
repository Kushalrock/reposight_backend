const repos = require('../repositories');
const logger = require('../utils/logger');
const contributorMetricsService = require('./contributorMetricsService');

async function leaveFeedback(prId, contributorId, data) {
  // Ensure PR exists and belongs to this contributor
  const prs = await repos.prRepo.getPRsByContributor(contributorId);
  const pr = prs.find(p => p.id === prId);
  if (!pr) throw new Error('NotFound');

  const feedback = await repos.feedbackRepo.insertFeedback({
    pr_id: prId,
    contributor_id: contributorId,
    issue_classification_rating: data.issue_classification_rating,
    repo_experience_rating: data.repo_experience_rating,
    documentation_rating: data.documentation_rating,
    onboarding_rating: data.onboarding_rating,
    comment: data.comment,
  });

  // Update contributor + repo metrics (async safe updates)
  try {
    await repos.metricsRepo.updateContributorMetrics(contributorId, {
      last_updated_at: new Date().toISOString(),
    });
    await repos.metricsRepo.updateRepoMetrics(pr.repo_id, {
      last_calculated_at: new Date().toISOString(),
    });
    // Recompute contributor feedback score and log
    const avgRating = (
      data.issue_classification_rating + data.repo_experience_rating + data.documentation_rating + data.onboarding_rating
    ) / 4;
    await contributorMetricsService.updateFeedbackScore(contributorId, pr.repo_id, avgRating, { type: 'user', userId: contributorId });
  } catch (err) {
    logger.warn({ err }, 'Metrics update failed');
  }

  await repos.logRepo.insertLog({
    repo_id: pr.repo_id,
    user_id: contributorId,
    action: 'feedback_given',
    metadata: { prId, ratings: data },
  });

  return feedback;
}

async function getFeedbackByRepo(repoId) {
  return await repos.feedbackRepo.getFeedbackByRepo(repoId);
}

module.exports = { leaveFeedback, getFeedbackByRepo };
