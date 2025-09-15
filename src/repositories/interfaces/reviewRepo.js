/**
 * Review repository interface
 */

/**
 * Insert or update repository review (unique per user per repo).
 * @param {Object} reviewData
 * @returns {Promise<Object>} Review object
 */
exports.upsertRepoReview = async (reviewData) => {};

/**
 * Fetch repository reviews with averages.
 * @param {string} repoId
 * @returns {Promise<Object>} { reviews: Array, average: number }
 */
exports.getRepoReviewsWithAverage = async (repoId) => {};
