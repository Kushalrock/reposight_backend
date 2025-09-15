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
   ```sh
   npm install
   ```

2. **Set up environment variables:**
   Copy `.env.example` to `.env` and fill in the required values:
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

3. **Run migrations:**
   - For Supabase: Use the SQL files in `migrations/` to create tables via the Supabase SQL editor.
   - For Postgres: Same SQL applies. (See `repositories/adapters/postgresAdapter.ts` for TODO.)

4. **Start the server:**
   ```sh
   npm run dev
   ```

5. **API Docs:**
   - Visit [http://localhost:3000/docs](http://localhost:3000/docs) (API key required in production)

## Scripts
- `npm run dev` — Start in dev mode (ts-node-dev)
- `npm run build` — Compile TypeScript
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
