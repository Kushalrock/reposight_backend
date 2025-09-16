const repos = require('../repositories');
const logger = require('../utils/logger');

async function recalcRepoMetrics(repoId) {
  try {
    const metrics = await repos.metricsRepo.updateRepoMetrics(repoId, {
      last_calculated_at: new Date().toISOString(),
    });
    return metrics;
  } catch (err) {
    logger.error(err, 'Failed to recalc repo metrics');
    throw err;
  }
}

async function recalcContributorMetrics(userId) {
  try {
    const metrics = await repos.metricsRepo.updateContributorMetrics(userId, {
      last_updated_at: new Date().toISOString(),
    });
    return metrics;
  } catch (err) {
    logger.error(err, 'Failed to recalc contributor metrics');
    throw err;
  }
}

async function recalcTrendingRepos() {
  try {
    // This should aggregate stars + forks + PR + feedback volume
    const trending = await repos.trendingRepo.insertTrending({
      repo_id: null, // adapter computes internally
      week_start_date: new Date(),
      activity_score: null,
    });
    return trending;
  } catch (err) {
    logger.error(err, 'Failed to recalc trending repos');
    throw err;
  }
}

module.exports = { recalcRepoMetrics, recalcContributorMetrics, recalcTrendingRepos };
