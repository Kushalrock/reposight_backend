/**
 * Repo Maintainers interface
 * Handles linking users ↔ repos with roles (owner, maintainer, collaborator).
 */
module.exports = {
  /**
   * Add or update a maintainer for a repo.
   * @param {Object} params
   * @param {number} params.repo_id
   * @param {number} params.user_id
   * @param {string} [params.role="maintainer"]
   */
  addMaintainer: async (params) => { throw new Error('Not implemented'); },

  /**
   * Remove a maintainer from a repo.
   * @param {number} repo_id
   * @param {number} user_id
   */
  removeMaintainer: async (repo_id, user_id) => { throw new Error('Not implemented'); },

  /**
   * List maintainers of a repo with user info.
   * @param {number} repo_id
   */
  listMaintainers: async (repo_id) => { throw new Error('Not implemented'); },
};
