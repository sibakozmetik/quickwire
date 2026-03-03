# ERD (MVP)

## Core Tables
- `roles(id, name)`
- `users(id, email, password_hash, role_id, status, created_at)`
- `sources(id, name, rss_url, category, language, priority, max_daily, is_active, allow_domain)`
- `raw_items(id, source_id, original_url, title, summary, content_raw, content_hash, published_at, status)`
- `articles(id, raw_item_id, author_id, title, slug, excerpt, content, category, tags[], cover_image, status, seo_title, seo_description, canonical_url, reading_time, published_at)`
- `article_revisions(id, article_id, editor_id, title, content, change_note, created_at)`
- `media_assets(id, article_id, type, url, provider, width, height, alt_text, created_at)`
- `social_accounts(id, platform, account_name, access_token_encrypted, is_active)`
- `social_posts(id, article_id, account_id, platform, payload_json, status, error, scheduled_at, sent_at)`
- `jobs(id, type, payload_json, status, created_at)`
- `job_runs(id, job_id, status, started_at, ended_at, logs)`
- `audit_logs(id, actor_id, action, entity_type, entity_id, metadata_json, created_at)`

## Indexes
- unique: `articles.slug`, `raw_items.original_url`
- compound: `raw_items(source_id, published_at)`, `articles(status, published_at)`
- search: `articles(title, excerpt)` + Meilisearch index
