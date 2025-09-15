// src/middleware/jwtAuth.js
const { verifyJWT } = require('../services/authService');
const { unauthorized } = require('../utils/errors');

async function jwtAuth(request, reply) {
  const authHeader = request.headers['authorization'];
  if (!authHeader) {
    return reply.code(401).send(unauthorized('Missing Authorization header'));
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyJWT(token);

  if (!payload) {
    return reply.code(401).send(unauthorized('Invalid or expired token'));
  }

  // attach user info to request
  request.user = payload;
}

module.exports = jwtAuth;
