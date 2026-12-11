# JA Assure — AI marketing and compliance workspace

JA Assure is a prototype marketing OS for Jade, Jaguar Transit and DoctorShield. Its real application is the Next.js frontend in `japai/apps/web`, backed by FastAPI, SQLAlchemy, PostgreSQL/pgvector and Gemini. Automated screening is not legal or regulatory certification.

**Hosted frontend:** https://japai.vercel.app  
**Configured API:** https://japai.onrender.com (Render)  
**Primary workflow:** https://japai.vercel.app/demo

## Workflow

1. Open **Compliance**. Select a brand and language.
2. Choose **Check existing copy** to assess literal text, or **Generate + check** to create and screen a LinkedIn draft.
3. Inspect the actual response, findings, policy references and revision suggestions. A prohibited phrase can be blocked without any model calls.
4. A generated version can be opened directly in the human review screen. Approve only after non-blocking completed checks; edited versions must be rechecked. Approval is not a publishing job.
5. Inspect **Run logs** for model run status and latency. Previous captured examples are explicitly marked archived.

Supported languages: English, Simplified Chinese, Malay and Indonesian. Other modules cover research, opportunity scoring, campaigns, lead intelligence, repurposing, creative prompts, simulated performance insights and feedback lessons.

## Deployment

Vercel project root: `japai/apps/web`. Framework: Next.js. Install: `npm ci`. Build: `npm run build`. Production branch: `main`.

The frontend uses same-origin `/backend/*` rewrites to the FastAPI host. Set Vercel's server/build variable `BACKEND_URL=https://japai.onrender.com` (existing absolute `NEXT_PUBLIC_API_URL` is supported as a fallback). If you change this variable, redeploy. The default production target is the existing Render URL. Do not store a Gemini key in Vercel public variables or client code.

On the **Render API service**, set `GEMINI_API_KEY` privately, `GEMINI_MODEL` to a model available to your account, and the correct `DATABASE_URL`. Optionally set `ALLOWED_ORIGINS` for additional frontend origins. Redeploy the Python backend after code changes. The configured database should be initialized with the Alembic migrations. `JA_STRICT_DB=1` prevents silent fallback to another database; `JA_DISABLE_LLM=1` disables model requests. Never commit credentials.

## Local full stack

From the repository root:

```powershell
cd japai
Copy-Item .env.example .env
# Edit .env; set private Gemini key if using generation, PUBLISHER_MODE=simulation.
docker compose up -d postgres
docker compose run --rm --no-deps api alembic upgrade head
docker compose run --rm --no-deps api python -m db.seed.load_demo_snapshot
docker compose up -d --build api web worker
```

Open http://localhost:3000. Use a fresh PostgreSQL database for the snapshot; it refuses to replace existing content. Do not force a load on existing data. No standalone interview HTML or special launcher is required.

## Structure

```
japai/
  apps/api/       FastAPI routers, agents, models, core
  apps/web/       Next.js routes, shared components, API client
  db/             migrations, seed scripts, captured fixtures
  tests/          regression and unit tests
  worker/         asynchronous publishing and analytics
  docker-compose.yml
```

See [architecture](japai/docs/architecture.md), [API reference](japai/docs/api-reference.md), [setup](japai/docs/setup-and-operations.md) and [known limitations](japai/docs/known-limitations.md). Generated databases, build metadata and PDFs are not tracked.

## Limitations

Keyword/category retrieval and claim overlap are heuristic, not embedding-based retrieval or proof of factual correctness. Failures in extraction or the judge require review. Human edits trigger rechecks. Language coverage is limited and policy lists need expert validation. Feedback modifies future prompts; it does not train the model. Analytics fixtures are synthetic, publishing is simulation unless explicitly configured, and approval alone does not publish. Authentication, tenant isolation, secure administration, real publisher integration, distributed quotas and cost accounting remain production work. Use non-sensitive sample data only and avoid public write access to a real insurance deployment.
