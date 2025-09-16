// Repo Pack schemas
module.exports = {
  pack: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      name: { type: 'string', maxLength: 200 },
      description: { type: 'string' },
      created_by: { type: 'integer' },
      created_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'name', 'created_by', 'created_at'],
  },
	packRequest: {
		type: 'object',
		properties: {
			name: { type: 'string', maxLength: 200 },
			description: { type: 'string' },
			created_by: { type: 'integer' },
		},
		required: ['name', 'created_by'],
	},
	packResponse: {
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					name: { type: 'string', maxLength: 200 },
					description: { type: 'string' },
					created_by: { type: 'integer' },
					created_at: { type: 'string', format: 'date-time' },
				},
				required: ['id', 'name', 'created_by', 'created_at'],
			},
		},
	},
};
