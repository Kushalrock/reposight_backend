/**
 * Feedback repository interface
 */

/**
 * Insert feedback per PR per contributor (unique).
 * @param {Object} feedbackData
 * @returns {Promise<Object>} Feedback object
 */
exports.insertFeedback = async (feedbackData) => {};

/**
 * Fetch all feedback for a repository.
 * @param {string} repoId
 * @returns {Promise<Array>} Array of feedback
 */
exports.getFeedbackForRepo = async (repoId) => {};
