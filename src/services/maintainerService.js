const repos = require('../repositories');

async function addMaintainer(repoId, actor, userId, role = 'maintainer') {
  // Only bot or existing maintainers can add
  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(repoId);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  const maintainer = await repos.maintainerRepo.addMaintainer({ repo_id: repoId, user_id: userId, role });

  await repos.logRepo.insertLog({
    repo_id: repoId,
    user_id: actor.userId,
    action: 'maintainer_added',
    metadata: { addedUser: userId, role },
  });

  return maintainer;
}

async function removeMaintainer(repoId, actor, userId) {
  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(repoId);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  await repos.maintainerRepo.removeMaintainer(repoId, userId);

  await repos.logRepo.insertLog({
    repo_id: repoId,
    user_id: actor.userId,
    action: 'maintainer_removed',
    metadata: { removedUser: userId },
  });

  return { success: true };
}

async function listMaintainers(repoId) {
  return await repos.maintainerRepo.listMaintainers(repoId);
}

module.exports = { addMaintainer, removeMaintainer, listMaintainers };
