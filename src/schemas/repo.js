// Repository schemas
module.exports = {
  repoIdParam: {
    type: 'object',
    properties: {
      repoId: { type: 'integer', minimum: 1 },
    },
    required: ['repoId'],
  },
  repository: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      github_repo_id: { type: 'integer' },
      name: { type: 'string', maxLength: 200 },
      owner: { type: 'string', maxLength: 100 },
      description: { type: 'string' },
      stars: { type: 'integer' },
      forks: { type: 'integer' },
      primary_language: { type: 'string', maxLength: 100 },
      is_active: { type: 'boolean' },
      created_at: { type: 'string', format: 'date-time' },
      last_synced_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'github_repo_id', 'name', 'owner', 'is_active', 'created_at'],
  },
  repoResponse: {
    type: 'object',
    properties: {
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          github_repo_id: { type: 'integer' },
          name: { type: 'string', maxLength: 200 },
          owner: { type: 'string', maxLength: 100 },
          description: { type: 'string' },
          stars: { type: 'integer' },
          forks: { type: 'integer' },
          primary_language: { type: 'string', maxLength: 100 },
          is_active: { type: 'boolean' },
          created_at: { type: 'string', format: 'date-time' },
          last_synced_at: { type: 'string', format: 'date-time' },
        },
        required: ['id', 'github_repo_id', 'name', 'owner', 'is_active', 'created_at'],
      },
    },
  },
};
