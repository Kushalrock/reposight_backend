const repos = require('../repositories');
const logger = require('../utils/logger');

async function getIssuesByRepo(repoId) {
  return await repos.issueRepo.getIssuesByRepo(repoId);
}

async function getIssuesByDifficulty(level) {
  return await repos.issueRepo.getIssuesByDifficulty(level);
}

async function closeIssue(issueId, actor) {
  const issues = await repos.issueRepo.getIssuesByRepo(issueId); // adjust adapter to get single issue
  const issue = Array.isArray(issues) ? issues.find(i => i.id === issueId) : null;
  if (!issue) throw new Error('NotFound');

  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(issue.repo_id);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  const closed = await repos.issueRepo.closeIssue(issueId);

  await repos.logRepo.insertLog({
    repo_id: issue.repo_id,
    user_id: actor.userId,
    action: 'issue_closed',
    metadata: { issueId, closedBy: actor.type },
  });

  return closed;
}

module.exports = { getIssuesByRepo, getIssuesByDifficulty, closeIssue };
