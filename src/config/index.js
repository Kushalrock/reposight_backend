// src/config/index.js
const dotenv = require('dotenv');
dotenv.config();

const NODE_ENV = process.env.NODE_ENV || 'development';
const PORT = Number(process.env.PORT || 4000);

// required minimal secrets
if (!process.env.JWT_SECRET) {
  throw new Error('Missing env: JWT_SECRET (set in .env)');
}
if (!process.env.REPOSIGHT_API_KEY) {
  throw new Error('Missing env: REPOSIGHT_API_KEY (set in .env)');
}

const config = {
  nodeEnv: NODE_ENV,
  port: PORT,
  // Supabase (optional for now)
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  // DB adapter choice: "supabase" or "postgres"
  dbAdapter: process.env.DB_ADAPTER || 'supabase',
  databaseUrl: process.env.DATABASE_URL || '',
  // GitHub app values (bot)
  githubAppId: process.env.GITHUB_APP_ID || '',
  githubPrivateKeyFile: process.env.GITHUB_PRIVATE_KEY_FILE || '',
  githubWebhookSecret: process.env.GITHUB_WEBHOOK_SECRET || '',
  // OAuth app (frontend login)
  githubOauthClientId: process.env.GITHUB_OAUTH_CLIENT_ID || '',
  githubOauthClientSecret: process.env.GITHUB_OAUTH_CLIENT_SECRET || '',
  oauthCallbackUrl: process.env.OAUTH_CALLBACK_URL || '',
  // Auth & secrets
  jwtSecret: process.env.JWT_SECRET,
  reposightApiKey: process.env.REPOSIGHT_API_KEY,
  // logging
  logLevel: process.env.LOG_LEVEL || (NODE_ENV === 'production' ? 'info' : 'debug'),
};

module.exports = config;
