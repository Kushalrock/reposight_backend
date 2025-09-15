// src/plugins/security.js
module.exports = async function (fastify, opts) {
  // CORS - in dev allow all origins. In prod pass specific origin via opts.corsOrigin
  await fastify.register(require('@fastify/cors'), {
    origin: opts.corsOrigin === undefined ? true : opts.corsOrigin,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  });

  // Security headers
  await fastify.register(require('@fastify/helmet'));

  // You can add rate-limiting or other security plugins here later.
};
