/**
 * User repository interface
 */

/**
 * Create or update a user from GitHub login.
 * @param {Object} userData
 * @returns {Promise<Object>} User object
 */
exports.upsertUserFromGithub = async (userData) => {};

/**
 * Fetch user by GitHub ID.
 * @param {string} githubId
 * @returns {Promise<Object|null>} User object or null
 */
exports.getUserByGithubId = async (githubId) => {};

/**
 * List repos where the user is a maintainer.
 * @param {string} userId
 * @returns {Promise<Array>} Array of repositories
 */
exports.listMaintainedRepos = async (userId) => {};
