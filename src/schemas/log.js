// Repo Log schemas
module.exports = {
  log: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      repo_id: { type: 'integer' },
      user_id: { type: 'integer' },
      action: { type: 'string', maxLength: 50 },
      metadata: { type: 'object' },
      timestamp: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'repo_id', 'action', 'timestamp'],
  },
	logRequest: {
		type: 'object',
		properties: {
			repo_id: { type: 'integer' },
			user_id: { type: 'integer' },
			action: { type: 'string', maxLength: 50 },
			metadata: { type: 'object' },
		},
		required: ['repo_id', 'action'],
	},
	logResponse: {
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					repo_id: { type: 'integer' },
					user_id: { type: 'integer' },
					action: { type: 'string', maxLength: 50 },
					metadata: { type: 'object' },
					timestamp: { type: 'string', format: 'date-time' },
				},
				required: ['id', 'repo_id', 'action', 'timestamp'],
			},
		},
	},
};
