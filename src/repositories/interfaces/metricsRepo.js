/**
 * Metrics repository interface
 */

/**
 * Insert stars/forks snapshot.
 * @param {Object} snapshotData
 * @returns {Promise<Object>} Snapshot object
 */
exports.insertStarsForksSnapshot = async (snapshotData) => {};

/**
 * Calculate trending repositories.
 * @returns {Promise<Array>} Array of trending repositories
 */
exports.calculateTrendingRepos = async () => {};

/**
 * Update repository metrics.
 * @param {string} repoId
 * @param {Object} metrics
 * @returns {Promise<Object>} Updated metrics object
 */
exports.updateRepoMetrics = async (repoId, metrics) => {};

/**
 * Update contributor metrics.
 * @param {string} userId
 * @param {Object} metrics
 * @returns {Promise<Object>} Updated metrics object
 */
exports.updateContributorMetrics = async (userId, metrics) => {};
