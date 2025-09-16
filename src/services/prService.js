const repos = require('../repositories');
const logger = require('../utils/logger');
const contributorMetricsService = require('./contributorMetricsService');

async function getPRsByContributor(userId) {
  return await repos.prRepo.getPRsByContributor(userId);
}

async function insertPR(data, actor) {
  // PRs are mostly inserted by the bot via webhook
  if (actor.type !== 'bot') throw new Error('Forbidden');

  const pr = await repos.prRepo.insertPR(data);

  // Update contributor metrics for PR creation
  try {
    await contributorMetricsService.incrementPRCount(pr.contributor_id, pr.repo_id, actor);
  } catch (err) {
    logger.warn({ err }, 'Failed to update contributor metrics after PR creation');
  }

  await repos.logRepo.insertLog({
    repo_id: data.repo_id,
    user_id: actor.userId,
    action: 'pr_opened',
    metadata: { prId: pr.id },
  });

  return pr;
}

async function mergePR(prId, actor) {
  if (actor.type !== 'bot' && actor.type !== 'user') throw new Error('Forbidden');

  const pr = await repos.prRepo.getPRById(prId);
  if (!pr) throw new Error('NotFound');

  // If user, must be repo maintainer
  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(pr.repo_id);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  }

  const merged = await repos.prRepo.updatePRStatus(prId, 'merged', new Date().toISOString());

  // Update contributor metrics for merge
  try {
    await contributorMetricsService.incrementMergedPR(pr.contributor_id, pr.repo_id, actor);
  } catch (err) {
    logger.warn({ err }, 'Failed to update contributor metrics after PR merge');
  }

  await repos.logRepo.insertLog({
    repo_id: pr.repo_id,
    user_id: actor.userId,
    action: 'pr_merged',
    metadata: { prId },
  });

  return merged;
}

module.exports = { getPRsByContributor, insertPR, mergePR };
