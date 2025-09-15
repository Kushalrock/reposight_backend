const authController = require('../controllers/authController');
const jwtAuth = require("../middleware/jwtAuth.js");

async function authRoutes(fastify) {
  // Redirect user to GitHub login
  fastify.get('/auth/github/login', authController.loginRedirect);

  // OAuth callback from GitHub
  fastify.get('/auth/github/callback', authController.githubCallback);

  // Return logged-in user info
  fastify.get('/me', { preHandler: [require('../middleware/jwtAuth.js')] }, authController.getMe);
}

module.exports = authRoutes;
