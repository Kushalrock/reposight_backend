// src/repositories/adapters/supabaseAdapter.js
const { createClient } = require('@supabase/supabase-js');
const config = require('../../config');
const logger = require('../../utils/logger');

// Initialize Supabase client
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

/**
 * Wraps a Supabase query to handle errors consistently.
 * Logs error and throws a proper JS Error if needed.
 */
async function exec(query, context = '') {
  const { data, error } = await query;
  if (error) {
    logger.error({ error, context }, 'Supabase query failed');
    throw new Error(error.message || 'Supabase query failed');
  }
  return data;
}

// ----------------------------- USERS -----------------------------
const userRepo = {
  async createOrUpdateUser({ github_id, github_username, email, avatar_url, profile_bio, role = 'user' }) {
    const data = await exec(
      supabase.from('Users').upsert(
        { github_id, github_username, email, avatar_url, profile_bio, role },
        { onConflict: 'github_id' }
      ).select().single(),
      'userRepo.createOrUpdateUser'
    );
    return data;
  },

  async getUserByGithubId(githubId) {
    return await exec(
      supabase.from('Users').select('*').eq('github_id', githubId).single(),
      'userRepo.getUserByGithubId'
    );
  },

  async listMaintainedRepos(userId) {
    return await exec(
      supabase.from('Repo_Maintainers')
        .select('Repositories(*)')
        .eq('user_id', userId),
      'userRepo.listMaintainedRepos'
    );
  },
};

// ----------------------------- REPOSITORIES -----------------------------
const repoRepo = {
  async upsertRepo({ github_repo_id, name, owner, description, stars, forks, primary_language, is_active = true }) {
    return await exec(
      supabase.from('Repositories').upsert(
        { github_repo_id, name, owner, description, stars, forks, primary_language, is_active },
        { onConflict: 'github_repo_id' }
      ).select().single(),
      'repoRepo.upsertRepo'
    );
  },

  async getRepoById(id) {
    return await exec(
      supabase.from('Repositories').select('*').eq('id', id).single(),
      'repoRepo.getRepoById'
    );
  },

  async getRepoByGithubId(githubRepoId) {
    return await exec(
      supabase.from('Repositories').select('*').eq('github_repo_id', githubRepoId).single(),
      'repoRepo.getRepoByGithubId'
    );
  },

  async searchRepos({ tags = [], language, minStars, minForks, difficulty }) {
    let query = supabase.from('Repositories').select(`
      *,
      Repo_Tags(tag),
      Issues(difficulty_level)
    `);

    if (language) query = query.eq('primary_language', language);
    if (minStars) query = query.gte('stars', minStars);
    if (minForks) query = query.gte('forks', minForks);

    // Join via issues for difficulty
    if (difficulty) {
      query = query.contains('Issues', [{ difficulty_level: difficulty }]);
    }

    if (tags.length > 0) {
      query = query.in('Repo_Tags.tag', tags);
    }

    return await exec(query, 'repoRepo.searchRepos');
  },

  async updateRepoDescription(repoId, description) {
    return await exec(
      supabase.from('Repositories').update({ description }).eq('id', repoId).select().single(),
      'repoRepo.updateRepoDescription'
    );
  },
};

// ----------------------------- ISSUES -----------------------------
const issueRepo = {
  async insertIssue({ github_issue_id, repo_id, title, difficulty_level, status = 'open', assigned_to }) {
    return await exec(
      supabase.from('Issues').insert({
        github_issue_id,
        repo_id,
        title,
        difficulty_level,
        status,
        assigned_to,
      }).select().single(),
      'issueRepo.insertIssue'
    );
  },

  async getIssuesByRepo(repoId) {
    return await exec(
      supabase.from('Issues').select('*').eq('repo_id', repoId),
      'issueRepo.getIssuesByRepo'
    );
  },

  async getIssuesByDifficulty(level) {
    return await exec(
      supabase.from('Issues').select('*').eq('difficulty_level', level),
      'issueRepo.getIssuesByDifficulty'
    );
  },

  async closeIssue(issueId) {
    return await exec(
      supabase.from('Issues').update({ status: 'closed', closed_at: new Date().toISOString() }).eq('id', issueId).select().single(),
      'issueRepo.closeIssue'
    );
  },
};

// ----------------------------- PRs -----------------------------
const prRepo = {
  async insertPR({ github_pr_id, repo_id, issue_id, contributor_id, status = 'open' }) {
    return await exec(
      supabase.from('Pull_Requests').insert({
        github_pr_id,
        repo_id,
        issue_id,
        contributor_id,
        status,
      }).select().single(),
      'prRepo.insertPR'
    );
  },

  async getPRsByContributor(userId) {
    return await exec(
      supabase.from('Pull_Requests').select('*').eq('contributor_id', userId),
      'prRepo.getPRsByContributor'
    );
  },

  async getPRsByRepo(repoId) {
    return await exec(
      supabase.from('Pull_Requests').select('*').eq('repo_id', repoId),
      'prRepo.getPRsByRepo'
    );
  },

  async getPRById(prId) {
    return await exec(
      supabase.from('Pull_Requests').select('*').eq('id', prId).single(),
      'prRepo.getPRById'
    );
  },

  async updatePRStatus(prId, status, merged_at = null) {
    return await exec(
      supabase.from('Pull_Requests')
        .update({ status, merged_at })
        .eq('id', prId)
        .select()
        .single(),
      'prRepo.updatePRStatus'
    );
  },
};

// ----------------------------- FEEDBACK -----------------------------
const feedbackRepo = {
  async insertFeedback({ pr_id, contributor_id, issue_classification_rating, repo_experience_rating, documentation_rating, onboarding_rating, comment }) {
    return await exec(
      supabase.from('Feedback').upsert({
        pr_id,
        contributor_id,
        issue_classification_rating,
        repo_experience_rating,
        documentation_rating,
        onboarding_rating,
        comment,
      }, { onConflict: 'pr_id,contributor_id' }).select().single(),
      'feedbackRepo.insertFeedback'
    );
  },

  async getFeedbackByRepo(repoId) {
    return await exec(
      supabase.from('Feedback')
        .select('*, Pull_Requests!inner(repo_id)')
        .eq('Pull_Requests.repo_id', repoId),
      'feedbackRepo.getFeedbackByRepo'
    );
  },
};

// ----------------------------- REVIEWS -----------------------------
const reviewRepo = {
  async insertOrUpdateReview({ repo_id, user_id, rating, comment }) {
    return await exec(
      supabase.from('Repo_Reviews').upsert(
        { repo_id, user_id, rating, comment },
        { onConflict: 'repo_id,user_id' }
      ).select().single(),
      'reviewRepo.insertOrUpdateReview'
    );
  },

  async getReviewsForRepo(repoId) {
    return await exec(
      supabase.from('Repo_Reviews').select('*').eq('repo_id', repoId),
      'reviewRepo.getReviewsForRepo'
    );
  },
};

// ----------------------------- PACKS -----------------------------
const packRepo = {
  async createPack({ name, description, created_by }) {
    return await exec(
      supabase.from('Repo_Packs').insert({ name, description, created_by }).select().single(),
      'packRepo.createPack'
    );
  },

  async addRepoToPack({ pack_id, repo_id }) {
    return await exec(
      supabase.from('Repo_Pack_Members').upsert({ pack_id, repo_id }).select().single(),
      'packRepo.addRepoToPack'
    );
  },

  async listReposInPack(packId) {
    return await exec(
      supabase.from('Repo_Pack_Members').select('Repositories(*)').eq('pack_id', packId),
      'packRepo.listReposInPack'
    );
  },
};

// ----------------------------- METRICS -----------------------------
const metricsRepo = {
  async insertStarsForksSnapshot({ repo_id, stars, forks }) {
    return await exec(
      supabase.from('Stars_Forks_History').insert({
        repo_id,
        stars,
        forks,
        snapshot_date: new Date().toISOString().split('T')[0],
      }).select().single(),
      'metricsRepo.insertStarsForksSnapshot'
    );
  },

  async updateRepoMetrics(repo_id, fields) {
    return await exec(
      supabase.from('Repo_Metrics').upsert({ repo_id, ...fields }, { onConflict: 'repo_id' }).select().single(),
      'metricsRepo.updateRepoMetrics'
    );
  },

  async updateContributorMetrics(user_id, fields) {
    return await exec(
      supabase.from('Contributor_Metrics').upsert({ user_id, ...fields }, { onConflict: 'user_id' }).select().single(),
      'metricsRepo.updateContributorMetrics'
    );
  },

  async getRepoMetrics(repo_id) {
    return await exec(
      supabase.from('Repo_Metrics').select('*').eq('repo_id', repo_id).single(),
      'metricsRepo.getRepoMetrics'
    );
  },

  async getContributorMetrics(user_id) {
    return await exec(
      supabase.from('Contributor_Metrics').select('*').eq('user_id', user_id).single(),
      'metricsRepo.getContributorMetrics'
    );
  },
};

// ----------------------------- BADGES -----------------------------
const badgeRepo = {
  async assignBadge({ user_id, badge_id }) {
    return await exec(
      supabase.from('User_Badges').upsert({ user_id, badge_id }, { onConflict: 'user_id,badge_id' }).select().single(),
      'badgeRepo.assignBadge'
    );
  },

  async listBadgesForUser(userId) {
    return await exec(
      supabase.from('User_Badges').select('*, Badges(*)').eq('user_id', userId),
      'badgeRepo.listBadgesForUser'
    );
  },
};
// ----------------------------- REPO MAINTAINERS -----------------------------
const maintainerRepo = {
  async addMaintainer({ repo_id, user_id, role = 'maintainer' }) {
    return await exec(
      supabase.from('Repo_Maintainers').upsert(
        { repo_id, user_id, role },
        { onConflict: 'repo_id,user_id' }
      ).select().single(),
      'maintainerRepo.addMaintainer'
    );
  },

  async removeMaintainer(repo_id, user_id) {
    return await exec(
      supabase.from('Repo_Maintainers').delete().eq('repo_id', repo_id).eq('user_id', user_id),
      'maintainerRepo.removeMaintainer'
    );
  },

  async listMaintainers(repo_id) {
    return await exec(
      supabase.from('Repo_Maintainers').select('*, Users(*)').eq('repo_id', repo_id),
      'maintainerRepo.listMaintainers'
    );
  },
};

// ----------------------------- REPO TAGS -----------------------------
const tagRepo = {
  async addTag({ repo_id, tag, added_by }) {
    return await exec(
      supabase.from('Repo_Tags').insert({ repo_id, tag, added_by }).select().single(),
      'tagRepo.addTag'
    );
  },

  async removeTag(repo_id, tag) {
    return await exec(
      supabase.from('Repo_Tags').delete().eq('repo_id', repo_id).eq('tag', tag),
      'tagRepo.removeTag'
    );
  },

  async listTags(repo_id) {
    return await exec(
      supabase.from('Repo_Tags').select('*').eq('repo_id', repo_id),
      'tagRepo.listTags'
    );
  },
};

// ----------------------------- REPO LOGS -----------------------------
const logRepo = {
  async insertLog({ repo_id, user_id = 'logbot', action, metadata }) {
    return await exec(
      supabase.from('Repo_Logs').insert({
        repo_id,
        user_id,
        action,
        metadata,
      }).select().single(),
      'logRepo.insertLog'
    );
  },

  async listLogs(repo_id, limit = 50) {
    return await exec(
      supabase.from('Repo_Logs').select('*').eq('repo_id', repo_id).order('timestamp', { ascending: false }).limit(limit),
      'logRepo.listLogs'
    );
  },
};

// ----------------------------- PERMISSIONS -----------------------------
const permissionRepo = {
  async grantPermission({ user_id, permission }) {
    return await exec(
      supabase.from('Permissions').insert({ user_id, permission }).select().single(),
      'permissionRepo.grantPermission'
    );
  },

  async revokePermission(user_id, permission) {
    return await exec(
      supabase.from('Permissions').delete().eq('user_id', user_id).eq('permission', permission),
      'permissionRepo.revokePermission'
    );
  },

  async listPermissions(user_id) {
    return await exec(
      supabase.from('Permissions').select('*').eq('user_id', user_id),
      'permissionRepo.listPermissions'
    );
  },
};

// ----------------------------- STAR/FORK HISTORY -----------------------------
const starsForksRepo = {
  async insertSnapshot({ repo_id, stars, forks }) {
    return await exec(
      supabase.from('Stars_Forks_History').insert({
        repo_id,
        stars,
        forks,
        snapshot_date: new Date().toISOString().split('T')[0],
      }).select().single(),
      'starsForksRepo.insertSnapshot'
    );
  },

  async getHistory(repo_id, days = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    return await exec(
      supabase.from('Stars_Forks_History')
        .select('*')
        .eq('repo_id', repo_id)
        .gte('snapshot_date', since)
        .order('snapshot_date', { ascending: true }),
      'starsForksRepo.getHistory'
    );
  },
};

// ----------------------------- TRENDING REPOS -----------------------------
const trendingRepo = {
  async insertTrending({ repo_id, week_start_date, activity_score }) {
    return await exec(
      supabase.from('Trending_Repos').upsert(
        { repo_id, week_start_date, activity_score },
        { onConflict: 'repo_id,week_start_date' }
      ).select().single(),
      'trendingRepo.insertTrending'
    );
  },

  async getTrending(limit = 10) {
    return await exec(
      supabase.from('Trending_Repos')
        .select('*, Repositories(*)')
        .order('activity_score', { ascending: false })
        .limit(limit),
      'trendingRepo.getTrending'
    );
  },
};

// ----------------------------- CONTRIBUTOR METRICS -----------------------------
const contributorMetricsRepo = {
  async getMetricsByUser(user_id) {
    return await exec(
      supabase.from('Contributor_Metrics').select('*').eq('user_id', user_id).single(),
      'contributorMetricsRepo.getMetricsByUser'
    );
  },

  async incrementPRCount(user_id, repo_id) {
    // Fetch current metrics (or initialize)
    let metrics = null;
    try {
      metrics = await this.getMetricsByUser(user_id);
    } catch (_) {
      metrics = null;
    }

    // Determine if this is the first PR for this repo by this user (including current PR)
    const prsForRepo = await exec(
      supabase.from('Pull_Requests').select('id').eq('contributor_id', user_id).eq('repo_id', repo_id),
      'contributorMetricsRepo.incrementPRCount.prsForRepo'
    );
    const isFirstForRepo = (prsForRepo?.length || 0) === 1;

    const newMetrics = {
      user_id,
      total_prs: (metrics?.total_prs || 0) + 1,
      merged_prs: metrics?.merged_prs || 0,
      avg_feedback_score: metrics?.avg_feedback_score ?? null,
      repos_contributed: (metrics?.repos_contributed || 0) + (isFirstForRepo ? 1 : 0),
      last_updated_at: new Date().toISOString(),
    };

    return await exec(
      supabase.from('Contributor_Metrics').upsert(newMetrics, { onConflict: 'user_id' }).select().single(),
      'contributorMetricsRepo.incrementPRCount'
    );
  },

  async incrementMergedPR(user_id) {
    let metrics = null;
    try {
      metrics = await this.getMetricsByUser(user_id);
    } catch (_) {
      metrics = null;
    }
    const newMetrics = {
      user_id,
      total_prs: metrics?.total_prs || 0,
      merged_prs: (metrics?.merged_prs || 0) + 1,
      avg_feedback_score: metrics?.avg_feedback_score ?? null,
      repos_contributed: metrics?.repos_contributed || 0,
      last_updated_at: new Date().toISOString(),
    };
    return await exec(
      supabase.from('Contributor_Metrics').upsert(newMetrics, { onConflict: 'user_id' }).select().single(),
      'contributorMetricsRepo.incrementMergedPR'
    );
  },

  async updateFeedbackScore(user_id, newRating) {
    // Recalculate from Feedbacks
    const feedbacks = await exec(
      supabase
        .from('Feedback')
        .select('issue_classification_rating,repo_experience_rating,documentation_rating,onboarding_rating')
        .eq('contributor_id', user_id),
      'contributorMetricsRepo.updateFeedbackScore.fetchFeedbacks'
    );

    let avg = null;
    if (feedbacks && feedbacks.length > 0) {
      const scores = feedbacks.map(f => (
        ((f.issue_classification_rating || 0) + (f.repo_experience_rating || 0) + (f.documentation_rating || 0) + (f.onboarding_rating || 0)) / 4
      ));
      avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      // round to 2 decimals to fit NUMERIC(3,2)
      avg = Math.round(avg * 100) / 100;
    }

    let metrics = null;
    try {
      metrics = await this.getMetricsByUser(user_id);
    } catch (_) {
      metrics = null;
    }
    const newMetrics = {
      user_id,
      total_prs: metrics?.total_prs || 0,
      merged_prs: metrics?.merged_prs || 0,
      avg_feedback_score: avg,
      repos_contributed: metrics?.repos_contributed || 0,
      last_updated_at: new Date().toISOString(),
    };
    return await exec(
      supabase.from('Contributor_Metrics').upsert(newMetrics, { onConflict: 'user_id' }).select().single(),
      'contributorMetricsRepo.updateFeedbackScore'
    );
  },

  async recalc(user_id) {
    // For now, recalc only recomputes avg_feedback_score
    return await this.updateFeedbackScore(user_id);
  },
};

module.exports = {
  userRepo,
  repoRepo,
  issueRepo,
  prRepo,
  feedbackRepo,
  reviewRepo,
  packRepo,
  metricsRepo,
  contributorMetricsRepo,
  badgeRepo,
  maintainerRepo,
  tagRepo,
  logRepo,
  permissionRepo,
  starsForksRepo,
  trendingRepo,
};

