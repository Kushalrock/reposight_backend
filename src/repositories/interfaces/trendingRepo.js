/**
 * Trending Repos interface
 * Weekly trending snapshots computed from activity.
 */
module.exports = {
  insertTrending: async ({ repo_id, week_start_date, activity_score }) => { throw new Error('Not implemented'); },
  getTrending: async (limit = 10) => { throw new Error('Not implemented'); },
};
