# NewsHub Architecture + Data Flow

## High-level Architecture
1. **Next.js Web** يقدم صفحات الأخبار (SSR/ISR) ولوحة التحكم.
2. **NestJS API** يدير المحتوى، auth، المصادر، وجدولة الوظائف.
3. **PostgreSQL** يخزن الكيانات الأساسية.
4. **Redis + BullMQ** يدير queue jobs: ingest, rewrite, image, social.
5. **Meilisearch** للفهرسة والبحث الفوري.
6. **MinIO/S3** لتخزين صور المقالات ووسائط السوشيال.

## Data Flow
1. Admin يضيف RSS source من `/admin/sources`.
2. Cron job `ingest:poll` يقرأ المصادر المفعلة كل X دقائق.
3. لكل item:
   - normalize + dedupe (url/title/content_hash)
   - حفظ في `raw_items`
   - enqueue `rewrite:article`
4. AI pipeline:
   - extract entities + keywords
   - generate Arabic SEO article draft
   - attach attribution
   - store to `articles` as `draft/review`
5. Admin أو Auto publish:
   - generate image (16:9 + 1:1)
   - upload to S3/MinIO
   - publish article + index in Meilisearch
   - enqueue `social:publish`
6. Social workers:
   - generate platform-specific copy
   - send to Facebook/X/Telegram APIs
   - store status to `social_posts`
7. Web يعرض المحتوى عبر SSR/ISR + RSS + sitemap + JSON-LD.
