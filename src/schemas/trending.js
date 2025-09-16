// Trending Repo schemas
module.exports = {
  trendingRepo: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      repo_id: { type: 'integer' },
      week_start_date: { type: 'string', format: 'date' },
      activity_score: { type: 'number' },
    },
    required: ['id', 'repo_id', 'week_start_date', 'activity_score'],
  },
  trendingResponse: {
    type: 'object',
    properties: {
      data: { $ref: '#/definitions/trendingRepo' },
    },
    definitions: {},
  },
};
