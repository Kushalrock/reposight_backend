// src/plugins/swagger.js
module.exports = async function (fastify, opts) {
  // Basic swagger setup (swagger 2.0 style, simple and robust)
  await fastify.register(require('@fastify/swagger'), {
    swagger: {
      info: {
        title: 'Reposight API',
        description: 'Reposight backend API (minimal bootstrapped docs)',
        version: '0.1.0',
      },
      consumes: ['application/json'],
      produces: ['application/json'],
    },
    hideUntagged: true, // only document routes that declare schema
  });

  // Swagger UI available at /docs
  await fastify.register(require('@fastify/swagger-ui'), {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: false,
    },
    staticCSP: true,
    exposeRoute: true, // expose the UI. protect in prod if needed.
  });
};
