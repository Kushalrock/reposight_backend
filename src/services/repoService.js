const repos = require('../repositories');
const logger = require('../utils/logger');

async function searchRepos(filters) {
  return await repos.repoRepo.searchRepos(filters);
}

async function getRepoDetails(repoId) {
  const repo = await repos.repoRepo.getRepoById(repoId);
  if (!repo) return null;

  const tags = await repos.tagRepo.listTags(repoId);
  const reviews = await repos.reviewRepo.getReviewsForRepo(repoId);
  let metrics;
  try {
    metrics = await repos.metricsRepo.updateRepoMetrics(repoId, {}); // placeholder fetch
  } catch {
    metrics = null;
  }

  return { ...repo, tags, reviews, metrics };
}

async function updateRepo(repoId, userId, fields) {
  // check if user is a maintainer
  const maintainers = await repos.maintainerRepo.listMaintainers(repoId);
  const isMaintainer = maintainers.some(m => m.user_id === userId);
  if (!isMaintainer) throw new Error('Forbidden');

  let updated = null;
  if (fields.description) {
    updated = await repos.repoRepo.updateRepoDescription(repoId, fields.description);
  }
  if (fields.tags) {
    for (const tag of fields.tags) {
      await repos.tagRepo.addTag({ repo_id: repoId, tag, added_by: userId });
    }
  }

  await repos.logRepo.insertLog({
    repo_id: repoId,
    user_id: userId,
    action: 'repo_updated',
    metadata: fields,
  });

  return updated;
}

module.exports = { searchRepos, getRepoDetails, updateRepo };
