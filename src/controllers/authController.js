const authService = require('../services/authService');
const { badRequest } = require('../utils/errors');

module.exports = {
  async loginRedirect(req, reply) {
    // Redirect to GitHub OAuth authorize endpoint
    const url = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_OAUTH_CLIENT_ID}&redirect_uri=${process.env.OAUTH_CALLBACK_URL}&scope=read:user,repo`;
    reply.redirect(url);
  },

  async githubCallback(req, reply) {
    const { code } = req.query;
    if (!code) return reply.code(400).send(badRequest('Missing code'));

    try {
      // Exchange code → access token
      const tokenResp = await fetch(`https://github.com/login/oauth/access_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          client_id: process.env.GITHUB_OAUTH_CLIENT_ID,
          client_secret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
          code,
        }),
      }).then(r => r.json());

      if (!tokenResp.access_token) {
        return reply.code(400).send(badRequest('GitHub OAuth failed'));
      }

      // Fetch user profile
      const userResp = await fetch('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${tokenResp.access_token}` },
      }).then(r => r.json());

      // Store/update in DB + issue JWT
      const { user, token } = await authService.githubLogin({
        github_id: userResp.id,
        github_username: userResp.login,
        email: userResp.email,
        avatar_url: userResp.avatar_url,
      });

      return { user, token };
    } catch (err) {
      req.log.error(err, 'GitHub callback failed');
      return reply.code(500).send({ error: 'Login failed' });
    }
  },

  async getMe(req, reply) {
    return { user: req.user };
  },
};
