const { verifyJWT } = require('../services/authService');
const config = require('../config');
const { unauthorized } = require('../utils/errors');

/**
 * Hybrid auth middleware
 * Allows either:
 *  - Maintainers with JWT
 *  - Bot with API key (x-api-key header)
 */
async function hybridAuth(request, reply) {
  const apiKey = request.headers['x-api-key'];
  if (apiKey && apiKey === config.reposightApiKey) {
    request.authType = 'bot';
    request.user = { id: null, role: 'bot' }; // bot has no userId
    return;
  }

  const authHeader = request.headers['authorization'];
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    const payload = verifyJWT(token);
    if (payload) {
      request.authType = 'user';
      request.user = { id: payload.userId, role: payload.role };
      return;
    }
  }

  return reply.code(401).send(unauthorized('Unauthorized: provide JWT or API key'));
}

module.exports = hybridAuth;
