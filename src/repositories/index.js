// src/repositories/index.js
const config = require('../config');
const logger = require('../utils/logger');

// Import adapters
const supabaseAdapter = require('./adapters/supabaseAdapter');
// const postgresAdapter = require('./adapters/postgresAdapter'); // future

/**
 * RepositoryFactory
 * Chooses the right DB adapter and returns all repositories.
 */
function RepositoryFactory() {
  let adapter;

  switch (config.dbAdapter) {
    case 'supabase':
      adapter = supabaseAdapter;
      logger.info('RepositoryFactory: using Supabase adapter');
      break;

    // Uncomment when ready for Postgres
    // case 'postgres':
    //   adapter = postgresAdapter;
    //   logger.info('RepositoryFactory: using Postgres adapter');
    //   break;

    default:
      throw new Error(`Unsupported DB_ADAPTER: ${config.dbAdapter}`);
  }

  return {
    userRepo: adapter.userRepo,
    repoRepo: adapter.repoRepo,
    issueRepo: adapter.issueRepo,
    prRepo: adapter.prRepo,
    feedbackRepo: adapter.feedbackRepo,
    reviewRepo: adapter.reviewRepo,
    packRepo: adapter.packRepo,
    metricsRepo: adapter.metricsRepo,
    contributorMetricsRepo: adapter.contributorMetricsRepo,
    badgeRepo: adapter.badgeRepo,
    maintainerRepo: adapter.maintainerRepo,
    tagRepo: adapter.tagRepo,
    logRepo: adapter.logRepo,
    permissionRepo: adapter.permissionRepo,
    starsForksRepo: adapter.starsForksRepo,
    trendingRepo: adapter.trendingRepo,
  };
}

// Export a singleton instance (factory already resolved)
module.exports = RepositoryFactory();
