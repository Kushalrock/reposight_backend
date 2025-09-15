// src/utils/logger.js
const pino = require('pino');
const config = require('../config');

// Pretty logger in dev, JSON in prod
const logger = pino({
  level: config.logLevel,
  transport: config.nodeEnv === 'development'
    ? { target: 'pino-pretty', options: { colorize: true } }
    : undefined,
});

module.exports = logger;
