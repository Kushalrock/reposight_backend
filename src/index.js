// src/index.js
const Fastify = require('fastify');
const config = require('./config');
const logger = require('./utils/logger');
require('./jobs/metricJobs');


async function buildServer() {
  const app = Fastify({
    logger, // use centralized logger
  });


  // plugins
  await app.register(require('./plugins/security'), {
    corsOrigin: config.nodeEnv === 'production' ? false : true,
  });

  // Swagger/OpenAPI docs
  await app.register(require('@fastify/swagger'), {
    openapi: {
      info: {
        title: 'Reposight API',
        description: 'OpenAPI documentation for Reposight backend',
        version: '1.0.0',
      },
      servers: [
        { url: 'http://localhost:4000', description: 'Local dev' },
      ],
      components: {},
    },
    exposeRoute: true,
    routePrefix: '/openapi.json',
  });
  await app.register(require('@fastify/swagger-ui'), {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true,
    },
    staticCSP: true,
    transformSpecification: (swaggerObject, request, reply) => {
      return swaggerObject;
    },
    transformSpecificationClone: true,
  });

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

  // routes
  await app.register(require('./routes/repo'));
  await app.register(require('./routes/issues'));
  await app.register(require('./routes/prs'));
  await app.register(require('./routes/feedback'));
  await app.register(require('./routes/reviews'));
  await app.register(require('./routes/maintainers'));
  await app.register(require('./routes/tags'));
  await app.register(require('./routes/logs'));
  await app.register(require('./routes/starsFork'));
  await app.register(require('./routes/metrics'));
  await app.register(require('./routes/contributorMetrics'));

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
