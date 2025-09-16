// Feedback schemas
module.exports = {
  feedback: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      pr_id: { type: 'integer' },
      contributor_id: { type: 'integer' },
      issue_classification_rating: { type: 'integer', minimum: 1, maximum: 5 },
      repo_experience_rating: { type: 'integer', minimum: 1, maximum: 5 },
      documentation_rating: { type: 'integer', minimum: 1, maximum: 5 },
      onboarding_rating: { type: 'integer', minimum: 1, maximum: 5 },
      comment: { type: 'string' },
      created_at: { type: 'string', format: 'date-time' },
    },
    required: ['id', 'pr_id', 'contributor_id', 'issue_classification_rating', 'repo_experience_rating', 'documentation_rating', 'onboarding_rating', 'created_at'],
  },
	feedbackRequest: {
		type: 'object',
		properties: {
			pr_id: { type: 'integer' },
			contributor_id: { type: 'integer' },
			issue_classification_rating: { type: 'integer', minimum: 1, maximum: 5 },
			repo_experience_rating: { type: 'integer', minimum: 1, maximum: 5 },
			documentation_rating: { type: 'integer', minimum: 1, maximum: 5 },
			onboarding_rating: { type: 'integer', minimum: 1, maximum: 5 },
			comment: { type: 'string' },
		},
		required: ['pr_id', 'contributor_id', 'issue_classification_rating', 'repo_experience_rating', 'documentation_rating', 'onboarding_rating'],
	},
	feedbackResponse: {
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { type: 'integer' },
					pr_id: { type: 'integer' },
					contributor_id: { type: 'integer' },
					issue_classification_rating: { type: 'integer', minimum: 1, maximum: 5 },
					repo_experience_rating: { type: 'integer', minimum: 1, maximum: 5 },
					documentation_rating: { type: 'integer', minimum: 1, maximum: 5 },
					onboarding_rating: { type: 'integer', minimum: 1, maximum: 5 },
					comment: { type: 'string' },
					created_at: { type: 'string', format: 'date-time' },
				},
				required: ['id', 'pr_id', 'contributor_id', 'issue_classification_rating', 'repo_experience_rating', 'documentation_rating', 'onboarding_rating', 'created_at'],
			},
		},
	},
};
