// Tag schemas
module.exports = {
  tag: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      repo_id: { type: 'integer' },
      tag: { type: 'string', maxLength: 100 },
      added_by: { type: 'integer' },
      created_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'repo_id', 'tag', 'created_at'],
  },
	tagRequest: {
		type: 'object',
		properties: {
			tag: { type: 'string', maxLength: 100 },
		},
		required: ['tag'],
	},
	tagResponse: {
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					repo_id: { type: 'integer' },
					tag: { type: 'string', maxLength: 100 },
					added_by: { type: 'integer' },
					created_at: { type: 'string', format: 'date-time' },
				},
				required: ['id', 'repo_id', 'tag', 'created_at'],
			},
		},
	},
};
