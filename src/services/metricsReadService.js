const repos = require('../repositories');

async function getRepoMetrics(repoId) {
  return await repos.metricsRepo.getRepoMetrics(repoId);
}

async function getContributorMetrics(userId) {
  return await repos.metricsRepo.getContributorMetrics(userId);
}

async function getTrendingRepos(limit = 10) {
  return await repos.trendingRepo.getTrending(limit);
}

module.exports = { getRepoMetrics, getContributorMetrics, getTrendingRepos };
