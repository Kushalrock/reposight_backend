// src/utils/env.js
require('dotenv').config();

function requireEnv(key) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
  return process.env[key];
}

function optionalEnv(key, defaultValue = '') {
  return process.env[key] || defaultValue;
}

module.exports = { requireEnv, optionalEnv };
