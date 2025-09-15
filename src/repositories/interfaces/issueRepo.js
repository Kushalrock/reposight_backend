/**
 * Issue repository interface
 */

/**
 * Insert issue with difficulty.
 * @param {Object} issueData
 * @returns {Promise<Object>} Issue object
 */
exports.insertIssue = async (issueData) => {};

/**
 * Get issues by repository ID.
 * @param {string} repoId
 * @returns {Promise<Array>} Array of issues
 */
exports.getIssuesByRepoId = async (repoId) => {};

/**
 * Get issues by difficulty (across repos).
 * @param {number} difficulty
 * @returns {Promise<Array>} Array of issues
 */
exports.getIssuesByDifficulty = async (difficulty) => {};

/**
 * Close issue when linked PR is merged.
 * @param {string} issueId
 * @returns {Promise<Object>} Updated issue object
 */
exports.closeIssue = async (issueId) => {};
