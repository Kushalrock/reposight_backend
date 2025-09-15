/**
 * Stars & Forks History interface
 * Stores historical snapshots of stars/forks for trending/analytics.
 */
module.exports = {
  insertSnapshot: async ({ repo_id, stars, forks }) => { throw new Error('Not implemented'); },
  getHistory: async (repo_id, days = 30) => { throw new Error('Not implemented'); },
};
