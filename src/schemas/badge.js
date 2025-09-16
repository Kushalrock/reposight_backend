// Badge schemas
module.exports = {
  badge: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      name: { type: 'string', maxLength: 100 },
      description: { type: 'string' },
      criteria: { type: 'object' },
      icon_url: { type: 'string' },
    },
    required: ['id', 'name'],
  },
  badgeRequest: {
    type: 'object',
    properties: {
      name: { type: 'string', maxLength: 100 },
      description: { type: 'string' },
      criteria: { type: 'object' },
      icon_url: { type: 'string' },
    },
    required: ['name'],
  },
  badgeResponse: {
    type: 'object',
    properties: {
      data: { $ref: '#/definitions/badge' },
    },
    definitions: {},
  },
};
