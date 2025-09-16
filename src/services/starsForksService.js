const repos = require('../repositories');
const logger = require('../utils/logger');

async function snapshotStarsForks(repoId, stars, forks) {
  try {
    return await repos.starsForksRepo.insertSnapshot({
      repo_id: repoId,
      stars,
      forks,
    });
  } catch (err) {
    logger.error(err, 'Failed to snapshot stars/forks');
    throw err;
  }
}

async function getHistory(repoId, weeks = 52) {
  return await repos.starsForksRepo.getHistory(repoId, weeks * 7); // adapter handles days
}

module.exports = { snapshotStarsForks, getHistory };
