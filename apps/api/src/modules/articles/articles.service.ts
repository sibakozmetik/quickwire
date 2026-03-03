import { Injectable, NotFoundException } from '@nestjs/common';

export type ArticleStatus = 'draft' | 'review' | 'scheduled' | 'published';
export type Article = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  status: ArticleStatus;
  sourceAttribution?: { name: string; url: string };
  publishedAt?: string;
};

@Injectable()
export class ArticlesService {
  private readonly articles: Article[] = [];
  private seq = 1;

  list() { return this.articles; }

  getBySlug(slug: string) {
    const article = this.articles.find((a) => a.slug === slug);
    if (!article) throw new NotFoundException('Article not found');
    return article;
  }

  createDraft(data: Omit<Article, 'id' | 'status'>) {
    const base = data.slug;
    let slug = base;
    let idx = 1;

    while (this.articles.some((article) => article.slug === slug)) {
      slug = `${base}-${idx++}`;
    }

    const article: Article = { id: this.seq++, status: 'draft', ...data, slug };
    this.articles.push(article);
    return article;
  }

  publish(id: number) {
    const article = this.articles.find((a) => a.id === id);
    if (!article) throw new NotFoundException('Article not found');
    article.status = 'published';
    article.publishedAt = new Date().toISOString();
    return article;
  }
}
