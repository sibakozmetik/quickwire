# NewsHub Monorepo (MVP)

منصة إخبارية حديثة متعددة الأقسام مع لوحة تحكم Admin، مبنية بهندسة Monorepo وجاهزة للتطوير المحلي والنشر.

## Stack المعتمد
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind
- **Backend**: NestJS + REST + Webhooks + BullMQ
- **Database**: PostgreSQL + Prisma (planned persistence upgrade)
- **Cache/Queue**: Redis + BullMQ
- **Search**: Meilisearch
- **Storage**: MinIO (S3-compatible)
- **Auth**: JWT + RBAC (scaffolded)
- **Observability**: Health checks + structured logs
- **Deploy**: Docker Compose (dev/prod) + GitHub Actions (CI)

## هل تحتاج npm على DigitalOcean؟
### مختصر
- **لو نشرت بـ Docker/Compose**: لا تحتاج تثبيت npm على السيرفر نفسه (الـ image تتكفل بذلك).
- **لو نشرت مباشرة بدون Docker**: نعم، تحتاج Node.js + npm (أو pnpm/yarn) على السيرفر للبناء والتشغيل.

### التوصية للإنتاج
استخدم `docker-compose.prod.yml` لتفادي مشاكل البيئة وتوحيد التشغيل.

## Monorepo Structure
- `apps/web`: موقع الأخبار + Admin UI
- `apps/api`: API + ingestion + AI pipeline + social publisher
- `packages/shared`: أنواع مشتركة (DTO/contracts)
- `docs`: architecture, ERD, roadmap

## Quick Start (Local Dev)
```bash
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

docker compose up -d postgres redis meilisearch minio
npm install
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000
- MinIO Console: http://localhost:9001
- Meilisearch: http://localhost:7700

## Production (DigitalOcean VPS via Docker Compose)
```bash
cp .env.example .env
# عدّل القيم الحقيقية في .env (DB, Redis, domains, secrets)

docker compose -f docker-compose.prod.yml up -d --build
```

## MVP Features
- صفحات أخبار حديثة (Home, Category, Article, Search)
- Admin dashboard أساسي
- CRUD للمصادر RSS
- Job مجدول لجلب RSS ومنع التكرار
- AI rewrite pipeline placeholder قابل للربط بـ OpenAI
- زر publish يولّد assets (hook) وينشر داخليًا + queue للسوشيال
- Activity log لمنشورات السوشيال

## CI
GitHub Actions يشغل: install, lint, build, test.

## Security Controls (MVP)
- JWT auth + RBAC guards (scaffolded)
- rate limit (planned middleware)
- SSRF allowlist for RSS domains
- input validation + sanitization points
- audit log hooks

## Known Environment Issue
إذا ظهر خطأ `npm install` مع `403` (policy/registry):
1. تأكد من registry:
   ```bash
   npm config get registry
   ```
2. أعده إلى npmjs:
   ```bash
   npm config set registry https://registry.npmjs.org/
   ```
3. تأكد عدم وجود proxy/policy داخل الشبكة يمنع scoped packages.

> التفاصيل المعمارية الكاملة: `docs/architecture.md` و `docs/erd.md` و `docs/roadmap.md`.
