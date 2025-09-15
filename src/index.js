// src/index.js
const Fastify = require('fastify');
const config = require('./config');
const logger = require('./utils/logger');

async function buildServer() {
  const app = Fastify({
    logger, // use centralized logger
  });

  // plugins
  await app.register(require('./plugins/security'), {
    corsOrigin: config.nodeEnv === 'production' ? false : true,
  });

  await app.register(require('./plugins/swagger'));

  // health check
  app.get('/health', {
    schema: {
      description: 'Health endpoint',
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'string' },
            env: { type: 'string' },
          },
        },
      },
    },
  }, async () => {
    return { status: 'ok', env: config.nodeEnv };
  });

  // root
  app.get('/', async () => ({ ok: true }));

  // graceful shutdown
  const start = async () => {
    try {
      await app.listen({ port: config.port, host: '0.0.0.0' });
      logger.info(`🚀 Reposight backend listening on port ${config.port}`);
    } catch (err) {
      logger.error(err, 'Server startup failed');
      process.exit(1);
    }
  };

  const stop = async () => {
    try {
      await app.close();
      logger.info('Server stopped');
    } catch (err) {
      logger.error(err, 'Error closing server');
    }
  };

  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);

  return { app, start, stop };
}

(async () => {
  const { start } = await buildServer();
  await start();
})();
