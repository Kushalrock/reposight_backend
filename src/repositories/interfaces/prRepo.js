/**
 * Pull Request repository interface
 */

/**
 * Insert pull request (link to repo and issue).
 * @param {Object} prData
 * @returns {Promise<Object>} Pull request object
 */
exports.insertPullRequest = async (prData) => {};

/**
 * Get pull requests by contributor.
 * @param {string} userId
 * @returns {Promise<Array>} Array of pull requests
 */
exports.getPullRequestsByContributor = async (userId) => {};
