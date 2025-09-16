// Contributor Metrics schemas
module.exports = {
  contributorMetrics: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      user_id: { type: 'integer' },
      total_prs: { type: 'integer' },
      merged_prs: { type: 'integer' },
      avg_feedback_score: { type: 'number', minimum: 0, maximum: 5 },
      repos_contributed: { type: 'integer' },
      last_updated_at: { type: 'string', format: 'date-time' },
    },
    required: ['user_id', 'total_prs', 'merged_prs', 'repos_contributed', 'last_updated_at'],
  },
  contributorMetricsResponse: {
    type: 'object',
    properties: {
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          user_id: { type: 'integer' },
          total_prs: { type: 'integer' },
          merged_prs: { type: 'integer' },
          avg_feedback_score: { type: 'number', minimum: 0, maximum: 5 },
          repos_contributed: { type: 'integer' },
          last_updated_at: { type: 'string', format: 'date-time' },
        },
        required: ['user_id', 'total_prs', 'merged_prs', 'repos_contributed', 'last_updated_at'],
      },
    },
  },
};
