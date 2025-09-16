// Issue schemas
module.exports = {
  issueIdParam: {
    type: 'object',
    properties: {
      issueId: { type: 'integer', minimum: 1 },
    },
    required: ['issueId'],
  },
  issue: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      github_issue_id: { type: 'integer' },
      repo_id: { type: 'integer' },
      title: { type: 'string' },
      difficulty_level: { type: 'integer', minimum: 1, maximum: 5 },
      status: { type: 'string', enum: ['open', 'closed'] },
      assigned_to: { type: 'integer' },
      created_at: { type: 'string', format: 'date-time' },
      closed_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'github_issue_id', 'repo_id', 'title', 'difficulty_level', 'status', 'created_at'],
  },
  issueRequest: {
    type: 'object',
    properties: {
      github_issue_id: { type: 'integer' },
      repo_id: { type: 'integer' },
      title: { type: 'string' },
      difficulty_level: { type: 'integer', minimum: 1, maximum: 5 },
      assigned_to: { type: 'integer' },
    },
    required: ['github_issue_id', 'repo_id', 'title', 'difficulty_level'],
  },
  issueResponse: {
    type: 'object',
    properties: {
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          github_issue_id: { type: 'integer' },
          repo_id: { type: 'integer' },
          title: { type: 'string' },
          difficulty_level: { type: 'integer', minimum: 1, maximum: 5 },
          status: { type: 'string', enum: ['open', 'closed'] },
          assigned_to: { type: 'integer' },
          created_at: { type: 'string', format: 'date-time' },
          closed_at: { type: 'string', format: 'date-time' },
        },
        required: ['id', 'github_issue_id', 'repo_id', 'title', 'difficulty_level', 'status', 'created_at'],
      },
    },
  },
};
