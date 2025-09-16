const repos = require('../repositories');

async function addTag(repoId, actor, tag) {
  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(repoId);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  const added = await repos.tagRepo.addTag({ repo_id: repoId, tag, added_by: actor.userId });

  await repos.logRepo.insertLog({
    repo_id: repoId,
    user_id: actor.userId,
    action: 'tag_added',
    metadata: { tag, addedBy: actor.type },
  });

  return added;
}

async function removeTag(repoId, actor, tag) {
  if (actor.type === 'user') {
    const maintainers = await repos.maintainerRepo.listMaintainers(repoId);
    const isMaintainer = maintainers.some(m => m.user_id === actor.userId);
    if (!isMaintainer) throw new Error('Forbidden');
  } else if (actor.type !== 'bot') {
    throw new Error('Forbidden');
  }

  const removed = await repos.tagRepo.removeTag(repoId, tag);

  await repos.logRepo.insertLog({
    repo_id: repoId,
    user_id: actor.userId,
    action: 'tag_removed',
    metadata: { tag, removedBy: actor.type },
  });

  return removed;
}

async function listTags(repoId) {
  return await repos.tagRepo.listTags(repoId);
}

module.exports = { addTag, removeTag, listTags };
