// Permission schemas
module.exports = {
  permission: {
    type: 'object',
    properties: {
      id: { type: 'integer' },
      user_id: { type: 'integer' },
      permission: { type: 'string', maxLength: 50 },
    },
    required: ['id', 'user_id', 'permission'],
  },
  permissionRequest: {
    type: 'object',
    properties: {
      user_id: { type: 'integer' },
      permission: { type: 'string', maxLength: 50 },
    },
    required: ['user_id', 'permission'],
  },
  permissionResponse: {
    type: 'object',
    properties: {
      data: { $ref: '#/definitions/permission' },
    },
    definitions: {},
  },
};
