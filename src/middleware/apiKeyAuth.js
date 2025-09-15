// src/middleware/apiKeyAuth.js
const config = require('../config');
const { unauthorized } = require('../utils/errors');

async function apiKeyAuth(request, reply) {
  const apiKey = request.headers['x-api-key'];
  if (!apiKey || apiKey !== config.reposightApiKey) {
    return reply.code(401).send(unauthorized('Invalid API key'));
  }
}

module.exports = apiKeyAuth;
