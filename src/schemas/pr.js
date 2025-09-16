// Pull Request schemas
module.exports = {
  prIdParam: {
    type: 'object',
    properties: {
      prId: { type: 'integer', minimum: 1 },
    },
    required: ['prId'],
  },
  pullRequest: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      github_pr_id: { type: 'integer' },
      repo_id: { type: 'integer' },
      issue_id: { type: 'integer' },
      contributor_id: { type: 'integer' },
      status: { type: 'string', enum: ['open', 'merged', 'closed'] },
      created_at: { type: 'string', format: 'date-time' },
      merged_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'github_pr_id', 'repo_id', 'contributor_id', 'status', 'created_at'],
  },
  prRequest: {
    type: 'object',
    properties: {
      github_pr_id: { type: 'integer' },
      repo_id: { type: 'integer' },
      issue_id: { type: 'integer' },
      contributor_id: { type: 'integer' },
      status: { type: 'string', enum: ['open', 'merged', 'closed'] },
    },
    required: ['github_pr_id', 'repo_id', 'contributor_id'],
  },
  prResponse: {
    type: 'object',
    properties: {
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          github_pr_id: { type: 'integer' },
          repo_id: { type: 'integer' },
          issue_id: { type: 'integer' },
          contributor_id: { type: 'integer' },
          status: { type: 'string', enum: ['open', 'merged', 'closed'] },
          created_at: { type: 'string', format: 'date-time' },
          merged_at: { type: 'string', format: 'date-time' },
        },
        required: ['id', 'github_pr_id', 'repo_id', 'contributor_id', 'status', 'created_at'],
      },
    },
  },
};
