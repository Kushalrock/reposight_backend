/**
 * Repo Pack repository interface
 */

/**
 * Admin create pack.
 * @param {Object} packData
 * @returns {Promise<Object>} Pack object
 */
exports.createPack = async (packData) => {};

/**
 * Add repository to pack.
 * @param {string} packId
 * @param {string} repoId
 * @returns {Promise<Object>} Updated pack object
 */
exports.addRepoToPack = async (packId, repoId) => {};

/**
 * List repositories in a pack.
 * @param {string} packId
 * @returns {Promise<Array>} Array of repositories
 */
exports.listReposInPack = async (packId) => {};
