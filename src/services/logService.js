const repos = require('../repositories');

async function insertLog({ repo_id, user_id, action, metadata }, actor) {
  // Only bot or admin should be able to directly write logs
  if (actor.type === 'user') {
    // TODO: if fine-grained permissions added later, check here
    throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  return await repos.logRepo.insertLog({
    repo_id,
    user_id,
    action,
    metadata,
  });
}

async function listLogs(repoId, actor) {
  // Only maintainers or bot can read logs
  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(repoId);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  return await repos.logRepo.listLogs(repoId);
}

module.exports = { insertLog, listLogs };
