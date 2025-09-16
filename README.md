# Reposight Backend

This is the backend for Reposight, a modular, production-ready TypeScript Fastify server. It is the only service allowed to write to the database, and is designed to be secure, testable, and easily swappable between Supabase and Postgres.

## Features
- **TypeScript (strict)**, Fastify framework
- **Supabase** via `@supabase/supabase-js` (adapter pattern for future Postgres support)
- **Zod** for validation and OpenAPI schema generation
- **Swagger UI** at `/docs` (protected in production)
- **Pino** logging
- **JWT** authentication for users, API key + HMAC for bot/webhooks
- **Idempotency** for webhooks
- **Modular, testable architecture**

## Quickstart

1. **Install dependencies:**

   ## Quickstart

   ### 1. Install dependencies
   ```sh
   npm install
   ```

   ### 2. Set up environment variables
   Copy `.env.example` to `.env` and fill in all required values. You must:
   - Create a Supabase project and obtain your `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
   - Generate a strong `JWT_SECRET` and `REPOSIGHT_API_KEY`.
   - Register a GitHub OAuth App and/or GitHub App (see below) to obtain `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and `GITHUB_WEBHOOK_SECRET`.
   - Set `DB_ADAPTER` to `supabase` (or `postgres` if using Postgres).
   - Set `FRONTEND_URL` to your frontend's URL.

   Example:
   ```env
   NODE_ENV=development
   PORT=3000
   SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   JWT_SECRET=your_jwt_secret
   REPOSIGHT_API_KEY=your_strong_api_key
   GITHUB_CLIENT_ID=your_github_client_id
   GITHUB_CLIENT_SECRET=your_github_client_secret
   GITHUB_WEBHOOK_SECRET=your_webhook_secret
   DB_ADAPTER=supabase
   SWAGGER_API_KEY=your_docs_api_key
   FRONTEND_URL=http://localhost:5173
   ```

   #### GitHub OAuth App Setup
   1. Go to https://github.com/settings/developers and click "New OAuth App".
   2. Set the callback URL to `http://localhost:5173/auth/callback` (or your frontend's URL).
   3. Save the `Client ID` and `Client Secret` for your `.env`.

   #### GitHub App Setup (for webhooks/integrations)
   1. Go to https://github.com/settings/apps and click "New GitHub App".
   2. Set webhook URL to `http://localhost:3000/webhooks/github` (or your deployed backend).
   3. Generate and download a private key (store as `reposight.pem`).
   4. Set permissions and subscribe to events as needed.
   5. Save the App ID, Client ID, Client Secret, and Webhook Secret in your `.env`.

   ### 3. Run database migrations
   - For Supabase: Use the SQL files in `migrations/` to create tables via the Supabase SQL editor.
   - For Postgres: Use the same SQL. (See `repositories/adapters/postgresAdapter.ts` for implementation details.)

   ### 4. Start the server
   ```sh
   npm run dev
   ```

   ### 5. API Documentation
   - Visit [http://localhost:3000/docs](http://localhost:3000/docs) (API key required in production)

   ### 6. Seeding/Test Data (Optional)
   - You may need to create initial users, repositories, or other data in your Supabase/Postgres instance for local development.

   ---
- `npm run start` — Run compiled server
- `npm run lint` — Lint code
- `npm run test` — Run tests

## Switching to Postgres
- Set `DB_ADAPTER=postgres` in `.env`.
- Implement the Postgres adapter in `src/repositories/adapters/postgresAdapter.ts` (see TODO in file).
- The rest of the code will use the new adapter automatically.

## Project Structure
```
src/
├─ index.ts
├─ config/
│  └─ index.ts
├─ plugins/
│  ├─ swagger.ts
│  ├─ security.ts
│  └─ logging.ts
├─ routes/
│  ├─ github.ts
│  ├─ auth.ts
│  ├─ repos.ts
│  ├─ feedback.ts
│  ├─ packs.ts
│  └─ metrics.ts
├─ controllers/
│  ├─ githubController.ts
│  ├─ authController.ts
│  ├─ repoController.ts
│  ├─ feedbackController.ts
│  └─ packController.ts
├─ services/
│  ├─ githubService.ts
│  ├─ userService.ts
│  ├─ repoService.ts
│  └─ feedbackService.ts
├─ repositories/
│  ├─ interfaces/
│  │  ├─ IUserRepo.ts
│  │  ├─ IRepoRepo.ts
│  │  ├─ IIssueRepo.ts
│  │  └─ IFeedbackRepo.ts
│  ├─ adapters/
│  │  └─ supabaseAdapter.ts
│  └─ index.ts   // repositoryFactory
├─ schemas/
│  └─ (zod schema files)
├─ utils/
│  ├─ webhook.ts (signature verify, idempotency)
│  └─ tokens.ts (JWT generation/verify + one-time feedback tokens)
├─ jobs/
│  └─ metricsJob.ts (skeleton)
└─ types/
```

## Testing
- Example unit tests are in `tests/`.
- Use `npm run test` to run tests.

## Security
- All bot endpoints require `REPOSIGHT_API_KEY` and HMAC signature.
- User endpoints require JWT.
- `/docs` is protected in production (see `SWAGGER_API_KEY`).

## TODO
- Implement `postgresAdapter` in `src/repositories/adapters/postgresAdapter.ts` for self-hosted Postgres.
- Add job queue, backups, and production hardening as needed.

---

For questions, see code comments and TODOs.
