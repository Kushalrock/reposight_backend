const repos = require('../repositories');
const logger = require('../utils/logger');

async function recalcTrendingRepos() {
  try {
    const allRepos = await repos.repoRepo.listRepos();

    // Build activity scores
    for (const repo of allRepos) {
      const history = await repos.starsForksRepo.getHistory(repo.id, 14); // last 2 weeks
      const last = history[history.length - 1] || { stars: 0, forks: 0 };
      const prev = history[history.length - 2] || { stars: 0, forks: 0 };

      const newStars = last.stars - prev.stars;
      const newForks = last.forks - prev.forks;

      // Get PR + feedback counts
      const mergedPRs = (await repos.prRepo.getPRsByRepo(repo.id)).filter(pr => pr.status === 'merged').length;
      const feedbackCount = (await repos.feedbackRepo.getFeedbackByRepo(repo.id)).length;

      const activityScore = (newStars * 2) + (newForks * 3) + (mergedPRs * 5) + feedbackCount;

      await repos.trendingRepo.insertTrending({
        repo_id: repo.id,
        week_start_date: new Date(),
        activity_score: activityScore,
      });
    }

    logger.info('Trending repos recalculated');
  } catch (err) {
    logger.error(err, 'Failed to recalc trending repos');
    throw err;
  }
}

async function getTrending(limit = 10) {
  return await repos.trendingRepo.getTrending(limit);
}

module.exports = { recalcTrendingRepos, getTrending };
