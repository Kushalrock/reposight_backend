/**
 * Badge repository interface
 */

/**
 * Assign badge to user.
 * @param {string} userId
 * @param {string} badgeId
 * @returns {Promise<Object>} Badge assignment object
 */
exports.assignBadge = async (userId, badgeId) => {};

/**
 * List badges for a user.
 * @param {string} userId
 * @returns {Promise<Array>} Array of badges
 */
exports.listUserBadges = async (userId) => {};
