import { Injectable, NotFoundException } from '@nestjs/common';
import { ArticlesService } from '../articles/articles.service';
import { IngestService } from '../ingest/ingest.service';
import { slugify } from '../../common/slug';

@Injectable()
export class AiService {
  constructor(private readonly ingestService: IngestService, private readonly articlesService: ArticlesService) {}

  rewriteRaw(rawId: number) {
    const raw = this.ingestService.listRaw().find((item) => item.id === rawId);
    if (!raw) throw new NotFoundException('Raw item not found');

    return this.articlesService.createDraft({
      title: `تحليل: ${raw.title}`,
      slug: slugify(raw.title),
      excerpt: 'ملخص محسّن متوافق SEO لمحتوى الخبر.',
      content: `## مقدمة\nهذا محتوى معاد صياغته (MVP placeholder) لخبر: ${raw.title}\n\n## التفاصيل\nيجب ربط هذا المسار لاحقًا بـ LLM لإنتاج 900-1400 كلمة مع معايير التحرير.`,
      category: 'general',
      tags: ['news', 'ai-rewrite'],
      sourceAttribution: { name: 'Original Source', url: raw.originalUrl },
    });
  }
}
