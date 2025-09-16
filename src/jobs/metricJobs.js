const cron = require('node-cron');
const metricsService = require('../services/metricsService');
const repos = require('../repositories');
const logger = require('../utils/logger');

// Run every night at 2 AM
cron.schedule('0 2 * * *', async () => {
  logger.info('Running nightly metrics job...');

  try {
    // Recalc metrics for all repos
    const allRepos = await repos.repoRepo.listRepos();
    for (const repo of allRepos) {
      await metricsService.recalcRepoMetrics(repo.id);
    }

    // Recalc metrics for all contributors
    const allUsers = await repos.userRepo.listUsers();
    for (const user of allUsers) {
      await metricsService.recalcContributorMetrics(user.id);
    }

    // Update trending repos weekly
    await metricsService.recalcTrendingRepos();

    logger.info('Nightly metrics job finished');
  } catch (err) {
    logger.error(err, 'Metrics job failed');
  }
});

cron.schedule('0 0 * * 0', async () => {
  logger.info('Running weekly stars/forks + trending job...');

  try {
    // Snapshot stars/forks
    const allRepos = await repos.repoRepo.listRepos();
    for (const repo of allRepos) {
      const freshRepo = await repos.repoRepo.getRepoById(repo.id); // fetch current stars/forks
      await starsForksService.snapshotStarsForks(repo.id, freshRepo.stars, freshRepo.forks);
    }

    // Recalc trending
    await trendingService.recalcTrendingRepos();

    logger.info('Weekly stars/forks + trending job finished');
  } catch (err) {
    logger.error(err, 'Weekly stars/forks job failed');
  }
});