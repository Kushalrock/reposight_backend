// User schemas
module.exports = {
  userIdParam: {
    type: 'object',
    properties: {
      userId: { type: 'integer', minimum: 1 },
    },
    required: ['userId'],
  },
  user: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      github_id: { type: 'integer' },
      github_username: { type: 'string', maxLength: 100 },
      email: { type: 'string', format: 'email' },
      avatar_url: { type: 'string' },
      has_logged_in: { type: 'boolean' },
      profile_bio: { type: 'string' },
      role: { type: 'string', enum: ['user', 'admin', 'bot'] },
      joined_at: { type: 'string', format: 'date-time' },
      last_active_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'github_id', 'github_username', 'role', 'joined_at'],
  },
  userResponse: {
    type: 'object',
    properties: {
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          github_id: { type: 'integer' },
          github_username: { type: 'string', maxLength: 100 },
          email: { type: 'string', format: 'email' },
          avatar_url: { type: 'string' },
          has_logged_in: { type: 'boolean' },
          profile_bio: { type: 'string' },
          role: { type: 'string', enum: ['user', 'admin', 'bot'] },
          joined_at: { type: 'string', format: 'date-time' },
          last_active_at: { type: 'string', format: 'date-time' },
        },
        required: ['id', 'github_id', 'github_username', 'role', 'joined_at'],
      },
    },
  },
};
