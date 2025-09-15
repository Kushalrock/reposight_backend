// src/services/authService.js
const jwt = require('jsonwebtoken');
const config = require('../config');
const repos = require('../repositories');
const logger = require('../utils/logger');

async function githubLogin({ github_id, github_username, email, avatar_url }) {
  try {
    // Upsert user in DB
    const user = await repos.userRepo.createOrUpdateUser({
      github_id,
      github_username,
      email,
      avatar_url,
      has_logged_in: true,
    });

    // Issue JWT
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    return { user, token };
  } catch (err) {
    logger.error(err, 'githubLogin failed');
    throw new Error('Login failed');
  }
}

function verifyJWT(token) {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (err) {
    logger.error(err, 'JWT verification failed');
    return null;
  }
}

module.exports = { githubLogin, verifyJWT };
