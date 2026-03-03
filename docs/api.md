# Core API Endpoints (MVP)

## Health
- `GET /api/v1/health`

## Sources
- `GET /api/v1/sources`
- `POST /api/v1/sources`

## Ingestion
- `GET /api/v1/ingest/raw`
- `POST /api/v1/ingest/raw`

## AI
- `POST /api/v1/ai/rewrite/:rawId`

## Articles
- `GET /api/v1/articles`
- `GET /api/v1/articles/:slug`
- `POST /api/v1/articles/draft`
- `POST /api/v1/articles/:id/publish`

## Social
- `POST /api/v1/social/compose`
- `POST /api/v1/social/queue`
- `GET /api/v1/social/posts`
