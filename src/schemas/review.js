// Review schemas
module.exports = {
  review: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      repo_id: { type: 'integer' },
      user_id: { type: 'integer' },
      rating: { type: 'integer', minimum: 1, maximum: 5 },
      comment: { type: 'string' },
      created_at: { type: 'string', format: 'date-time' },
      updated_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'repo_id', 'user_id', 'rating', 'created_at', 'updated_at'],
  },
	reviewRequest: {
		type: 'object',
		properties: {
			repo_id: { type: 'integer' },
			user_id: { type: 'integer' },
			rating: { type: 'integer', minimum: 1, maximum: 5 },
			comment: { type: 'string' },
		},
		required: ['repo_id', 'user_id', 'rating'],
	},
	reviewResponse: {
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					repo_id: { type: 'integer' },
					user_id: { type: 'integer' },
					rating: { type: 'integer', minimum: 1, maximum: 5 },
					comment: { type: 'string' },
					created_at: { type: 'string', format: 'date-time' },
					updated_at: { type: 'string', format: 'date-time' },
				},
				required: ['id', 'repo_id', 'user_id', 'rating', 'created_at', 'updated_at'],
			},
		},
	},
};
